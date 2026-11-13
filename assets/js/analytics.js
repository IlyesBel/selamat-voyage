/* Mesure d'audience PostHog, comme sur l'ancien site : sans cookie ni stockage local (persistence « memory »), donc
   pas de bandeau de consentement ; pas d'enregistrement de session. Compte les pages vues et la fin du questionnaire.
   La clé « phc_… » est publique par conception (elle est faite pour être dans le navigateur). */
!function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled onFeatureFlags getFeatureFlag getFeatureFlagPayload reloadFeatureFlags group updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures getActiveMatchingSurveys getSurveys onSessionId".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
if (!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
  posthog.init("phc_yoxFjTGhtYdag4P8GiFKSpkgCMcxKaMnQSbUSVLHmLmv", {
    api_host: "https://eu.i.posthog.com",
    persistence: "memory",
    person_profiles: "identified_only",
    disable_session_recording: true
  });
}
