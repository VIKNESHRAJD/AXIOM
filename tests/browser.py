"""Run on a loopback origin with an isolated profile. No production data."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from functools import partial
import sys
import json
from time import perf_counter

root = Path(__file__).resolve().parents[1]
server = ThreadingHTTPServer(('127.0.0.1',0),partial(SimpleHTTPRequestHandler,directory=str(root)))
Thread(target=server.serve_forever,daemon=True).start()
url = 'http://127.0.0.1:%d/' % server.server_port
with sync_playwright() as api:
    engine = sys.argv[1] if len(sys.argv)>1 else 'chromium'
    browser = getattr(api,engine).launch()
    timings=[]
    for width in (390,820,1440):
        ctx = browser.new_context(viewport={'width':width,'height':940},reduced_motion='reduce')
        page = ctx.new_page()
        errors = []
        page.on('pageerror',lambda e:errors.append(str(e)))
        started=perf_counter()
        page.goto(url)
        page.locator('.vista h1').wait_for(state='visible')
        assert page.locator('.topnav button[data-go=home]').get_attribute('aria-current')=='page'
        startup=perf_counter()-started
        page.evaluate("""localStorage.setItem('axiom-v1',JSON.stringify({done:{kept:true},notes:{old:'saved'}}))""")
        page.reload()
        assert page.evaluate("state.notes.old==='saved' && state.done.kept")
        ctx.set_offline(True)
        page.add_script_tag(content=(root/'tests/open-browser.js').read_text())
        assert page.evaluate('openSuite()')
        ctx.set_offline(False)
        page.reload()
        assert page.evaluate("Object.keys(state.done).length>=4")
        if width==1440:
            for name,path in [('pulse','singularity'),('helix','helix'),('compiler','compiler'),('sentinel','forge'),('evidence','compiler')]:
                page.goto(url+'?suite='+name+'#/nexus/'+path)
                page.evaluate((root/f'tests/{name}-browser.js').read_text())
            page.evaluate("localStorage.setItem('axiom-v1','{broken')")
            page.reload()
            assert page.locator('#storageOpen').is_visible()
            assert page.evaluate("localStorage.getItem('axiom-v1')")=='{broken'
        assert not errors,errors
        ctx.close()
        timings.append({'viewport_width':width,'startup_seconds':round(startup,3),'scenario_seconds':round(perf_counter()-started,3)})
        print(engine,width,'PASS',timings[-1])
    browser.close()
    (root/'dist').mkdir(exist_ok=True)
    (root/'dist'/f'browser-{engine}.json').write_text(json.dumps({'engine':engine,'measurements':timings},indent=2)+'\n')
server.shutdown()
