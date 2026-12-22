"""Testes da vitrine com o envio ao WhatsApp interceptado."""
import os
from datetime import date, timedelta
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = os.getenv("SITE_URL", (Path(__file__).resolve().parents[1] / "index.html").as_uri())


def check(browser, width):
    errors = []
    page = browser.new_page(viewport={"width": width, "height": 880},
                            is_mobile=width < 700, has_touch=width < 700)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("response", lambda response: errors.append(response.url) if response.status >= 400 else None)
    page.add_init_script("window.open = url => {window.order = decodeURIComponent(url)}")
    page.goto(URL)
    page.evaluate("document.fonts.ready")
    assert page.locator("article").count() == 3
    page.click("#next")
    assert page.inner_text("#caption") == "Bombom cravejado"
    page.click('[data-id="2"]')
    page.click("form .pill")
    assert "1 × Bombom no pote" in page.evaluate("window.order")
    page.select_option("#mode", index=2)
    page.fill("#district", "Centro")
    page.click("#closeBtn")
    page.click("#eventBtn")
    page.fill("#guests", "45")
    page.select_option("#when", index=1)
    day = date.today() + timedelta(days=30)
    page.fill("#day", day.isoformat())
    page.click("form .pill")
    order = page.evaluate("window.order")
    assert all(value in order for value in [day.strftime("%d/%m/%Y"), "Centro", "Convidados: 45"])
    page.click("#closeBtn")
    page.click('[data-add="7"]')
    assert "Brownie" in page.inner_text("#items")
    page.click("#closeBtn")
    page.get_by_text("Todos", exact=True).click()
    assert page.locator("article").count() == 6
    page.evaluate("Promise.all([...document.images].map(img => {img.loading='eager';return img.decode()}))")
    assert page.evaluate("document.body.scrollWidth") == width
    page.reload()
    assert page.inner_text("#count") == "2"
    assert not errors, errors
    page.close()
    print(f"{width}px OK", flush=True)


if __name__ == "__main__":
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(executable_path=os.getenv("CHROME_BIN"))
        for width in (320, 390, 768, 1024, 1440):
            check(browser, width)
        browser.close()
