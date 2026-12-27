"""Run axe-core from the specified local dev dependency on every lesson."""
import os
import json
from playwright.sync_api import sync_playwright
from threading import Thread
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium')
    page=browser.new_page(viewport={'width':375,'height':812})
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.add_script_tag(path=os.environ['AXE_PATH'])
    errors={}
    for i in range(20):
        page.select_option('#menu',str(i))
        page.evaluate('document.querySelectorAll("details").forEach(d=>d.open=true)')
        results=page.evaluate("""async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target.join(' '))])""")
        for rule,nodes in results:
            errors.setdefault(rule,set()).update(nodes)
    print(json.dumps({k:list(v) for k,v in errors.items()}))
    assert not errors
    page.keyboard.press('Control+Home')
    page.evaluate("document.querySelector('.jump').focus()")
    page.keyboard.press('Enter')
    assert page.evaluate("document.activeElement.id")=='lessonMain'
    page.select_option('#menu','3')
    page.focus('#unit')
    page.keyboard.press('ArrowDown')
    assert page.input_value('#unit')=='0,1'
    page.locator('#large').check()
    page.set_viewport_size(dict(width=320,height=760))
    for i in range(20):
        page.select_option('#menu',str(i))
        page.evaluate('document.querySelectorAll("details").forEach(d=>d.open=true)')
        assert page.evaluate('document.documentElement.scrollWidth')<=320,i
    print('Keyboard navigation and expanded 320px layout checks passed')
