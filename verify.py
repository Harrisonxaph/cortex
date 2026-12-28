from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
    page=browser.new_page(has_touch=True,reduced_motion='reduce')
    page.on('pageerror',lambda e: print(e))
    page.goto('http://127.0.0.1:8061/')
    page.wait_for_selector('#offline:not(:empty)',timeout=4000)
    for width in [375,390,430,768,820,1024,1440]:
        page.set_viewport_size(dict(width=width,height=850))
        assert page.evaluate('document.documentElement.scrollWidth')<=width
        page.screenshot(path=f'/tmp/c{width}.png')
    for _ in range(8):
        page.tap('#next')
    assert 'Printed — 11' in page.inner_text('#memory')
    page.locator('input').nth(1).press('Home')
    page.context.set_offline(True)
    page.reload()
    assert '-29' in page.inner_text('#math')
    page.context.set_offline(False)
    page.click('#restart')
    page.select_option('#speed','750')
    page.click('#play')
    page.wait_for_function("why.textContent.startsWith('2/')")
    page.click('#play')
    assert page.inner_text('#play')=='Play'
    page.fill('#guess','-5')
    page.click('#check')
    assert 'Mathematics 3' in page.inner_text('#levels')
    with page.expect_download() as download:
        page.click('#download')
    page.click('#reset')
    page.set_input_files('#upload',str(download.value.path()))
    page.wait_for_function("math.textContent.includes('-29')")
    assert 'Mathematics 3' in page.inner_text('#levels')
