/* Selamat Voyage – interactions de la page d'accueil (sans dépendance) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bubble = document.querySelector('.wa-fab');
  if (bubble) {
    var contacts = document.querySelectorAll('main a[href*="wa.me/"]:not(.wa-fab), .hcta a[href*="wa.me/"], .tsticky');
    var pendingFrame = false;
    function preventOverlap() {
      if (pendingFrame) return;
      pendingFrame = true;
      requestAnimationFrame(function () {
        var box = bubble.getBoundingClientRect();
        var overlap = Array.from(contacts).some(function (target) {
          var other = target.getBoundingClientRect();
          return other.width && other.height && other.top < box.bottom && other.bottom > box.top &&
            other.left < box.right && other.right > box.left && getComputedStyle(target).visibility === 'visible';
        });
        bubble.classList.toggle('wa-fab--overlap', overlap);
        pendingFrame = false;
      });
    }
    preventOverlap();
    window.addEventListener('scroll', preventOverlap, { passive: true });
    window.addEventListener('resize', preventOverlap);
    window.addEventListener('load', preventOverlap, { once: true });
  }

  // Ne pas laisser la liste des langues devant le lien qui reçoit le focus.
  document.querySelectorAll('details.langs').forEach(function (languageMenu) {
    function closeOutside(event) {
      if (languageMenu.open && !languageMenu.contains(event.target)) languageMenu.open = false;
    }
    document.addEventListener('click', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !languageMenu.open) return;
      languageMenu.open = false;
      languageMenu.querySelector('summary').focus();
    });
  });

  /* ------------------------------------------------------------------
     Méga-menus : ouverture au survol (CSS) + clavier / tactile (JS)
     ------------------------------------------------------------------ */
  var megaItems = document.querySelectorAll('.nav__item--mega');
  function setMega(item, open) {
    item.classList.toggle('is-open', open);
    item.querySelector('.nav__link').setAttribute('aria-expanded', String(open));
    if (open) item.classList.remove('is-dismissed');
  }
  function closeAllMega(except) {
    megaItems.forEach(function (item) { if (item !== except) setMega(item, false); });
  }
  megaItems.forEach(function (item) {
    var link = item.querySelector('.nav__link');
    var firstTouch = false;
    item.addEventListener('mouseenter', function () {
      if (!window.matchMedia('(hover: hover)').matches) return;
      closeAllMega(item);
      setMega(item, true);
    });
    item.addEventListener('mouseleave', function () {
      item.classList.remove('is-dismissed');
      if (!item.contains(document.activeElement)) setMega(item, false);
    });
    item.addEventListener('focusin', function () { closeAllMega(item); setMega(item, true); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) setMega(item, false); });
    // Le focus tactile précède « click » : retenir l’état du menu au premier contact.
    link.addEventListener('pointerdown', function (e) {
      firstTouch = e.pointerType === 'touch' && !item.classList.contains('is-open');
    });
    link.addEventListener('pointercancel', function () { firstTouch = false; });
    link.addEventListener('click', function (e) {
      if (firstTouch && e.detail !== 0 && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        e.preventDefault();
        closeAllMega(item);
        setMega(item, true);
      }
      firstTouch = false;
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var active = document.activeElement.closest('.nav__item--mega.is-open');
    if (active) active.querySelector('.nav__link').focus({ preventScroll: true });
    megaItems.forEach(function (item) {
      if (item.matches(':hover')) item.classList.add('is-dismissed');
    });
    closeAllMega(null);
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.nav__item--mega')) closeAllMega(null); });

  /* ------------------------------------------------------------------
     Menu mobile
     ------------------------------------------------------------------ */
  var burger = document.querySelector('.nav__burger');
  var drawer = document.getElementById('mobile-menu');
  function showPanel(id) {
    drawer.querySelectorAll('.drawer__panel').forEach(function (p) { p.hidden = p.id !== id; });
    var first = drawer.querySelector('#' + id + ' button, #' + id + ' a, #' + id + ' summary');
    if (first) first.focus({ preventScroll: true });
  }
  var drawerTimer;
  function openDrawer() {
    clearTimeout(drawerTimer);
    drawer.hidden = false;
    drawer.inert = false;
    showPanel('drawer-main');
    requestAnimationFrame(function () { if (!drawer.inert) drawer.classList.add('is-open'); });
    document.documentElement.classList.add('no-scroll');
    burger.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer(restoreFocus) {
    drawer.classList.remove('is-open');
    document.documentElement.classList.remove('no-scroll');
    burger.setAttribute('aria-expanded', 'false');
    if (restoreFocus !== false) burger.focus({ preventScroll: true });
    drawer.inert = true;
    clearTimeout(drawerTimer);
    drawerTimer = setTimeout(function () { drawer.hidden = true; }, reduceMotion ? 0 : 250);
  }
  if (burger && drawer) {
    burger.addEventListener('click', openDrawer);
    drawer.addEventListener('click', function (e) {
      var opener = e.target.closest('[data-drawer-open]');
      if (opener) { showPanel('drawer-' + opener.getAttribute('data-drawer-open')); return; }
      if (e.target.closest('[data-drawer-back]')) { showPanel('drawer-main'); return; }
      if (e.target.closest('[data-drawer-close]')) { closeDrawer(); return; }
      // Le questionnaire intercepte le lien dans la page : retirer le voile avant le défilement.
      var link = e.target.closest('a[href]');
      if (link && link.origin === location.origin && link.target !== '_blank' && !e.ctrlKey && !e.metaKey && !e.shiftKey) closeDrawer(false);
    });
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden || drawer.inert) return;
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var controls = Array.from(drawer.querySelectorAll('button:not(:disabled), a[href], summary')).filter(function (el) {
        return el.getClientRects().length && el.tabIndex >= 0 && getComputedStyle(el).visibility !== 'hidden';
      });
      if (!controls.length) return;
      var first = controls[0], last = controls[controls.length - 1];
      if (!drawer.contains(document.activeElement) || document.activeElement === (e.shiftKey ? first : last)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    });
    window.matchMedia('(min-width: 905px)').addEventListener('change', function (m) { if (m.matches && !drawer.hidden) closeDrawer(); });
  }

  /* Placeholder court sur mobile, comme le site */
  var mqMobile = window.matchMedia('(max-width: 599.98px)');
  function placeholders() {
    if (document.documentElement.lang !== 'fr') return;
    document.querySelectorAll('input[type="search"].search__input').forEach(function (input) {
      var text = mqMobile.matches ? 'Où partir ?' : 'Où souhaitez-vous partir ?';
      input.placeholder = text;
      input.setAttribute('aria-label', text);
    });
  }
  placeholders();
  mqMobile.addEventListener('change', placeholders);

  /* ------------------------------------------------------------------
     Drag helper (souris + tactile)
     ------------------------------------------------------------------ */
  function onDrag(el, handlers) {
    var startX = 0, startY = 0, dx = 0, active = false, horizontal = null, pointerId = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.button !== 0) return;
      active = true; horizontal = null; dx = 0;
      startX = e.clientX; startY = e.clientY; pointerId = e.pointerId;
    });
    el.addEventListener('pointermove', function (e) {
      if (!active || e.pointerId !== pointerId) return;
      var mx = e.clientX - startX, my = e.clientY - startY;
      if (horizontal === null && (Math.abs(mx) > 6 || Math.abs(my) > 6)) {
        horizontal = Math.abs(mx) > Math.abs(my);
        if (horizontal) { el.setPointerCapture(pointerId); handlers.start(); }
        else { active = false; return; }
      }
      if (horizontal) { dx = mx; handlers.move(dx); }
    });
    function end() {
      if (!active) return;
      active = false;
      if (horizontal) handlers.end(dx);
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // Empêche le clic sur un lien après un glisser
    el.addEventListener('click', function (e) { if (Math.abs(dx) > 6) { e.preventDefault(); e.stopPropagation(); dx = 0; } }, true);
  }

  /* ------------------------------------------------------------------
     Carrousel « expériences » : défilement continu en boucle
     (≈ 48 px/s, comme le site), glissable
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-marquee]').forEach(function (marquee) {
    var track = marquee.querySelector('.marquee__track');
    var speed = 48.3, offset = reduceMotion ? 0 : -458.5;
    var loop = 0, last = 0, dragBase = 0, frame = 0, dragging = false;
    var stopped = reduceMotion, onScreen = !('IntersectionObserver' in window);
    var names = {
      fr: ['Mettre le défilement en pause', 'Reprendre le défilement'],
      en: ['Pause scrolling', 'Resume scrolling'], es: ['Pausar el desplazamiento', 'Reanudar el desplazamiento'],
      de: ['Automatischen Bildlauf anhalten', 'Automatischen Bildlauf fortsetzen'],
      it: ['Pausa scorrimento', 'Riprendi scorrimento'], nl: ['Scrollen pauzeren', 'Scrollen hervatten'],
      pt: ['Pausar deslocamento', 'Retomar deslocamento'], pl: ['Wstrzymaj przewijanie', 'Wznów przewijanie'],
      sv: ['Pausa rullning', 'Fortsätt rulla'], da: ['Sæt rulning på pause', 'Genoptag rulning'],
      nb: ['Sett rulling på pause', 'Fortsett rulling']
    };
    var labels = names[document.documentElement.lang] || names.fr;
    var control = document.createElement('button');
    control.type = 'button';
    control.className = 'marquee__pause';
    control.setAttribute('data-marquee-pause', '');
    marquee.prepend(control);
    function measure() { loop = track.scrollWidth / 2; }
    function wrap(x) { if (!loop) return x; while (x <= -loop) x += loop; while (x > 0) x -= loop; return x; }
    function render() { track.style.transform = 'translate3d(' + offset.toFixed(2) + 'px,0,0)'; }
    function tick(t) {
      if (!last) last = t;
      offset = wrap(offset - speed * Math.min(64, t - last) / 1000);
      last = t;
      render();
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (onScreen && !stopped && !dragging && !track.contains(document.activeElement)) frame = requestAnimationFrame(tick);
    }
    function setStopped(value) {
      stopped = value;
      control.setAttribute('aria-label', labels[stopped ? 1 : 0]);
      control.title = labels[stopped ? 1 : 0];
      control.textContent = stopped ? '▶' : 'Ⅱ';
      sync();
    }
    control.addEventListener('click', function () { setStopped(!stopped); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { onScreen = entries[0].isIntersecting; sync(); }).observe(marquee);
    }
    // Les cartes déplacées par transform ne sont pas ramenées à l’écran par la tabulation.
    function reveal(card) {
      if (!card || !track.contains(card)) return;
      // Ne jamais déplacer sous le doigt une carte visible, mais révéler un lien hors cadre.
      var box = card.getBoundingClientRect(), bounds = marquee.getBoundingClientRect();
      if (!card.matches(':focus-visible') && box.right > bounds.left && box.left < bounds.right) return;
      marquee.scrollLeft = 0;
      var left = card.offsetLeft, width = card.offsetWidth;
      if (left + offset < 0 || left + width + offset > marquee.clientWidth) {
        offset = -Math.max(0, left - Math.max(0, (marquee.clientWidth - width) / 2));
        render();
      }
    }
    track.addEventListener('focusin', function (e) { reveal(e.target); sync(); });
    track.addEventListener('focusout', function () { requestAnimationFrame(sync); });
    window.addEventListener('resize', function () { measure(); reveal(document.activeElement); });
    window.addEventListener('load', measure);
    measure(); render(); setStopped(reduceMotion);
    onDrag(marquee, {
      start: function () { dragging = true; sync(); dragBase = offset; marquee.classList.add('is-dragging'); },
      move: function (dx) { offset = wrap(dragBase + dx); render(); },
      end: function () { marquee.classList.remove('is-dragging'); dragging = false; sync(); },
    });
  });

  /* ------------------------------------------------------------------
     Carrousels à pas (experts, avis)
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-carousel]').forEach(function (carousel) {
    var viewport = carousel.querySelector('.carousel__viewport');
    var track = carousel.querySelector('.carousel__track');
    var slides = track.children;
    var prev = carousel.querySelector('.carousel__btn--prev');
    var next = carousel.querySelector('.carousel__btn--next');
    var index = 0;

    function slideW() { return slides[0] ? slides[0].getBoundingClientRect().width : 0; }
    function perView() { var w = slideW(); return w ? Math.max(1, Math.round((track.getBoundingClientRect().width) / w)) : 1; }
    function maxIndex() { return Math.max(0, slides.length - perView()); }
    function maxOffset() { return Math.max(0, track.scrollWidth - track.getBoundingClientRect().width); }
    function offsetFor(i) { return Math.min(i * slideW(), maxOffset()); }
    function update() {
      index = Math.max(0, Math.min(index, maxIndex()));
      track.style.transform = 'translate3d(' + (-offsetFor(index)).toFixed(2) + 'px,0,0)';
      if (prev) prev.hidden = index === 0;
      if (next) next.hidden = index >= maxIndex();
    }
    if (prev) prev.addEventListener('click', function () { index -= 1; update(); });
    if (next) next.addEventListener('click', function () { index += 1; update(); });
    onDrag(viewport, {
      start: function () { carousel.classList.add('is-dragging'); },
      move: function (dx) {
        var x = -offsetFor(index) + dx;
        x = Math.min(0, Math.max(-maxOffset(), x));
        track.style.transform = 'translate3d(' + x + 'px,0,0)';
      },
      end: function (dx) {
        carousel.classList.remove('is-dragging');
        var steps = Math.round(-dx / Math.max(1, slideW() * 0.6));
        if (Math.abs(dx) > 40 && steps === 0) steps = dx < 0 ? 1 : -1;
        index += steps;
        update();
      },
    });
    window.addEventListener('resize', update);
    update();
  });

  /* ------------------------------------------------------------------
     Onglets « Nos inspirations de voyage »
     ------------------------------------------------------------------ */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab); });
      tab.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        if (e.key === 'Home') j = 0;
        if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
  });

  /* ------------------------------------------------------------------
     Filtres « Découvrez nos plus belles destinations »
     ------------------------------------------------------------------ */
  var filters = document.querySelectorAll('.filter');
  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-filter');
      filters.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      document.querySelectorAll('.dest__grid').forEach(function (g) { g.hidden = g.getAttribute('data-group') !== key; });
    });
  });

  /* ------------------------------------------------------------------
     Pages internes : galeries des cartes itinéraires
     ------------------------------------------------------------------ */
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var track = g.querySelector('.tcard__track');
    var dots = g.querySelectorAll('.tcard__dot');
    var n = track.children.length, i = 0;
    function go(k) {
      i = (k + n) % n;
      track.style.transform = 'translateX(' + (-100 * i) + '%)';
      dots.forEach(function (d, j) {
        d.classList.toggle('is-active', j === i);
        d.setAttribute('aria-current', String(j === i));
      });
    }
    g.querySelector('.tcard__nav--prev').addEventListener('click', function () { go(i - 1); });
    g.querySelector('.tcard__nav--next').addEventListener('click', function () { go(i + 1); });
    dots.forEach(function (d, j) {
      d.setAttribute('aria-current', String(j === i));
      d.addEventListener('click', function () { go(j); });
    });
    onDrag(g, { start: function () {}, move: function () {}, end: function (dx) { if (Math.abs(dx) > 30) go(i + (dx < 0 ? 1 : -1)); } });
  });

  /* « Voir plus » : déplie un texte tronqué */
  document.querySelectorAll('[data-clamp-toggle]').forEach(function (b) {
    var target = b.parentElement.querySelector('[data-clamp]');
    b.addEventListener('click', function () {
      var open = target.classList.toggle('is-open');
      b.textContent = open ? 'Voir moins' : 'Voir plus';
    });
  });

  /* « Afficher plus » : révèle les éléments masqués par lots de 6 */
  document.querySelectorAll('[data-more]').forEach(function (b) {
    var scope = b.closest('[data-more-scope]');
    b.addEventListener('click', function () {
      var hidden = scope.querySelectorAll('[data-more-item][hidden]');
      for (var k = 0; k < Math.min(6, hidden.length); k++) hidden[k].hidden = false;
      if (!scope.querySelector('[data-more-item][hidden]')) b.hidden = true;
    });
  });

  /* Citations : pagination 1/n */
  document.querySelectorAll('[data-quotes]').forEach(function (q) {
    var slides = q.querySelectorAll('.quote'), i = 0;
    var prev = q.querySelector('[data-q-prev]'), next = q.querySelector('[data-q-next]'), count = q.querySelector('[data-q-count]');
    function go(k) {
      i = Math.max(0, Math.min(slides.length - 1, k));
      slides.forEach(function (s, j) { s.hidden = j !== i; });
      prev.disabled = i === 0; next.disabled = i === slides.length - 1;
      count.textContent = (i + 1) + '/' + slides.length;
    }
    prev.addEventListener('click', function () { go(i - 1); });
    next.addEventListener('click', function () { go(i + 1); });
  });

  /* Formulaire : compteurs de voyageurs */
  document.querySelectorAll('[data-counter]').forEach(function (row) {
    var v = row.querySelector('[data-value]'), dec = row.querySelector('[data-dec]'), inc = row.querySelector('[data-inc]');
    var min = parseInt(row.getAttribute('data-min'), 10) || 0;
    function set(n) { n = Math.max(min, Math.min(9, n)); v.textContent = n; dec.disabled = n <= min; inc.disabled = n >= 9; }
    dec.addEventListener('click', function () { set(parseInt(v.textContent, 10) - 1); });
    inc.addEventListener('click', function () { set(parseInt(v.textContent, 10) + 1); });
  });

  /* Sous-navigation collante : bouton d'action une fois collée */
  document.querySelectorAll('[data-subnav]').forEach(function (s) {
    var sentinel = document.createElement('div');
    s.parentNode.insertBefore(sentinel, s);
    new IntersectionObserver(function (en) { s.classList.toggle('is-stuck', !en[0].isIntersecting); }).observe(sentinel);

    // Conserver les liens sans JS ; distinguer le bouton du panneau dépliable.
    var menus = s.querySelectorAll('.subnav__item--menu');
    var opened = null;
    function show(item) {
      opened = item;
      menus.forEach(function (other) {
        var control = other.querySelector('.subnav__toggle');
        if (!control) return;
        other.classList.toggle('is-open', other === item);
        control.setAttribute('aria-expanded', String(other === item));
      });
    }
    menus.forEach(function (item, index) {
      var panel = item.querySelector('.subnav__menu');
      if (!panel || item.firstChild.nodeType !== 3) return;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'subnav__toggle';
      button.textContent = item.firstChild.nodeValue.trim();
      panel.id = panel.id || 'sv-subnav-' + index;
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', 'false');
      item.replaceChild(button, item.firstChild);
      item.removeAttribute('tabindex');
      item.classList.add('is-ready');
      var closeOnClick = false;
      item.addEventListener('pointerenter', function (event) {
        if (event.pointerType === 'mouse' && !s.contains(document.activeElement)) show(item);
      });
      item.addEventListener('pointerleave', function () {
        if (opened === item && !item.contains(document.activeElement)) show(null);
      });
      button.addEventListener('pointerdown', function () { closeOnClick = opened === item && document.activeElement === button; });
      button.addEventListener('focus', function () { if (button.matches(':focus-visible')) show(item); });
      button.addEventListener('click', function (event) {
        var close = event.detail ? closeOnClick : opened === item;
        show(close ? null : item);
        closeOnClick = false;
      });
      item.addEventListener('focusout', function (event) {
        if (opened === item && !item.contains(event.relatedTarget)) show(null);
      });
    });
    if (menus.length) {
      document.addEventListener('click', function (event) { if (opened && !opened.contains(event.target)) show(null); });
      document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' || !opened) return;
        if (opened.contains(document.activeElement)) opened.querySelector('button').focus({ preventScroll: true });
        show(null);
      });
    }
  });

  /* ------------------------------------------------------------------
     Défilement doux vers les champs de recherche (ancres #destination_search-*)
     ------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#destination_search"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      var input = target.querySelector('.search__input');
      if (input) setTimeout(function () { input.focus({ preventScroll: true }); }, reduceMotion ? 0 : 500);
    });
  });
})();

/* Barre collante de bas d'écran : apparaît après le défilement de l'en-tête */
(function () {
  var bar = document.querySelector('[data-sbar]');
  if (!bar) return;
  function upd() { bar.classList.toggle('is-shown', window.scrollY > 400); }
  window.addEventListener('scroll', upd, { passive: true });
  upd();
})();
