import sys
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
from playwright.sync_api import sync_playwright

class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as p:
    browser=p.webkit.launch() if '--webkit' in sys.argv else p.chromium.launch(executable_path='/usr/bin/chromium')
    page=browser.new_page(viewport=dict(width=375,height=820))
    page.on('pageerror',lambda e:print(e))
    page.goto(f'http://127.0.0.1:{server.server_port}/')
    page.wait_for_function('!!navigator.serviceWorker.controller')
    page.click('#practice summary')
    def run(code):
        page.fill('#source',code)
        page.click('#execute')
        page.wait_for_function("!document.getElementById('execute').disabled",timeout=35000)
        print(page.inner_text('#runtimeState'),page.inner_text('#consoleText'))
        return page.inner_text('#consoleText')
    assert run('def double(x):\n    return x * 2\nprint(double(4))')=='8'
    page.click('#newer')
    page.click('#newer')
    assert 'x = int 4' in page.inner_text('#traceMemory')
    page.click('#newer')
    assert 'Returning int 8' in page.inner_text('#traceState')
    page.locator('#traceState').scroll_into_view_if_needed()
    page.screenshot(path='/tmp/python.png')
    server.shutdown()
    server.server_close()
    page.reload()
    page.click('#practice summary')
    assert run('total = 0\nfor i in range(4):\n    total += i\nprint(total)')=='6'
    run('import js')
    assert 'Only import math' in page.inner_text('#runtimeState')
    page.evaluate("document.getElementById('execute').click();document.getElementById('halt').click()")
    assert page.inner_text('#runtimeState')=='Cancelled.'
    page.select_option('#exercise','fuel')
    run('def fuel(hours, rate, start):\n    return 13')
    assert 'First failing case fuel(0, 8, 5)' in page.inner_text('#runtimeState')
    run('def fuel(hours, rate, start):\n    return start + rate * hours')
    assert 'All 3' in page.inner_text('#runtimeState')
