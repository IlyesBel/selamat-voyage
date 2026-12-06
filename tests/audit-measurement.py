"""Run with Python Playwright + Chromium and Node 22.13+. Offline unless --qa-ingest.
Browser requests are intercepted, including all navigation; no external lead/contact calls.
"""
import json, mimetypes, os, subprocess, sys
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
from urllib.error import HTTPError
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
server = subprocess.Popen(['node', str(root/'tests/measurement-sandbox.cjs'), *sys.argv[1:]], stdout=subprocess.PIPE, text=True)
try:
    port = int(server.stdout.readline())
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None)
        ctx = browser.new_context(service_workers='block',reduced_motion='reduce')
        page = ctx.new_page(); page.set_default_timeout(5000)
        seen, leads, blocked = [], [], []
        def route(r):
            u = urlsplit(r.request.url); path = u.path
            if u.netloc != 'audit.invalid':
                blocked.append(u.hostname); return r.abort()
            if path in ['/api/lead/','/api/measurement/']:
                data = r.request.post_data_json
                if path.endswith('measurement/'):
                    assert data['context']['source'] == 'qa'
                req = Request(f'http://127.0.0.1:{port}'+path,data=r.request.post_data.encode(),headers={'Cookie':r.request.all_headers().get('cookie',''),'Sec-Fetch-Site':'same-origin','Content-Type':'application/json'})
                try: resp = urlopen(req,timeout=10)
                except HTTPError as e: resp = e
                body = resp.read(); status = resp.status
                if path.endswith('lead/'): leads.append((status,json.loads(body)))
                else: seen.append((data['event'],data['context'],status))
                return r.fulfill(status=status,body=body,content_type='application/json')
            f = root/path.lstrip('/'); f = f/'index.html' if f.is_dir() else f
            if root not in f.resolve().parents or not f.is_file(): return r.abort()
            r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(f.name)[0] or 'application/octet-stream')
        ctx.route('**/*',route)
        # Suppress only the destination; the site's capture listener still runs on genuine clicks.
        ctx.add_init_script("""document.addEventListener('click',e=>{if(e.target.closest?.('a[href*="wa.me"]')) e.preventDefault()});document.addEventListener('auxclick',e=>e.preventDefault())""")
        origin = 'https://audit.invalid'; privacy = origin+'/protection-des-donnees-personnelles/?utm_source=qa'
        page.goto(privacy); click = lambda selector: page.locator(selector).first.click()
        wa = 'footer a[href*="wa.me"]'
        click(wa); click('[data-sv-measurement-decline]'); click(wa); page.wait_for_timeout(100); assert not seen
        click('[data-sv-measurement-accept]'); click(wa); page.locator(wa).first.click(button='middle')
        page.goto(origin+'/planifier/'); click('[data-group=dest]'); click('#ee-next'); click('#ee-next'); click('[data-datemode=flex]'); click('#ee-next'); click('[data-group=duration]'); click('#ee-next'); click('[data-group=hl]'); click('#ee-next'); click('[data-group=budget]'); click('#ee-next')
        page.locator('#ee-wa').fill('+12025550142'); click('button.ee-send'); page.locator('#ee-save-error').wait_for(state='visible'); click('button.ee-send'); page.locator('.ee-sent').wait_for(); click('.ee-sent a.ee-send'); page.wait_for_timeout(500)
        assert leads == [(502,{'ok':False,'error':'storage'}),(200,{'ok':True})], leads
        expected = {'page_viewed':2,'whatsapp_click':3,'quiz_started':1,'quiz_step_viewed':7,'quiz_answered':6,'lead_submit_attempt':2,'lead_save_failed':1}
        assert Counter(x[0] for x in seen)==expected,Counter(x[0] for x in seen)
        assert {x[2] for x in seen}=={202}; assert len({x[1]['journeyId'] for x in seen})==1
        assert [x[1]['step'] for x in seen if x[0]=='quiz_step_viewed'] == 'destination travelers dates duration highlights budget done'.split()
        assert not any(h and ('whatsapp' in h or h=='wa.me') for h in blocked)
        print(json.dumps({'journey':seen[0][1]['journeyId'],'events':expected,'measurement_http':202,'lead_http':[x[0] for x in leads]}))
finally:
    server.terminate(); server.wait()
