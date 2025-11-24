"""
Mobile Responsive Audit Script
Captures screenshots of all pages at mobile (375px) and tablet (768px) breakpoints
"""

from playwright.sync_api import sync_playwright
import os
import time

BASE_URL = "http://localhost:3009"
SCREENSHOT_DIR = r"A:\Work 2\financial_website-master\screenshots"

# All pages to test
PAGES = [
    # Core pages
    ("/", "home"),
    ("/individuals", "individuals"),
    ("/business", "business"),

    # Individuals section
    ("/individuals/remittance", "individuals-remittance"),
    ("/individuals/rate-calculator", "individuals-rate-calculator"),
    ("/individuals/delivery-methods", "individuals-delivery-methods"),
    ("/individuals/network-coverage", "individuals-network-coverage"),
    ("/individuals/why-usi-money", "individuals-why-usi-money"),
    ("/individuals/affiliate", "individuals-affiliate"),
    ("/individuals/how-it-works", "individuals-how-it-works"),

    # Business section
    ("/business/corporate-fx", "business-corporate-fx"),
    ("/business/remittance", "business-remittance"),
    ("/business/rate-calculator", "business-rate-calculator"),
    ("/business/process-flow", "business-process-flow"),
    ("/business/network-coverage", "business-network-coverage"),
    ("/business/why-usi-fx", "business-why-usi-fx"),
    ("/business/affiliate", "business-affiliate"),
    ("/business/contact-sales", "business-contact-sales"),
    ("/business/help-center", "business-help-center"),
    ("/business/download-app", "business-download-app"),

    # Coverage section
    ("/coverage/countries", "coverage-countries"),
    ("/coverage/currencies", "coverage-currencies"),
    ("/coverage/network-partners", "coverage-network-partners"),
    ("/coverage/europe", "coverage-europe"),
    ("/coverage/asia-pacific", "coverage-asia-pacific"),
    ("/coverage/americas", "coverage-americas"),

    # Solutions section
    ("/solutions/whitelabel", "solutions-whitelabel"),
    ("/solutions/baas", "solutions-baas"),
    ("/solutions/raas", "solutions-raas"),
    ("/solutions/payment-accounts", "solutions-payment-accounts"),

    # Developers section
    ("/developers/get-started", "developers-get-started"),
    ("/developers/guides", "developers-guides"),
    ("/developers/resources", "developers-resources"),
    ("/developers/api-reference", "developers-api-reference"),
    ("/developers/api-status", "developers-api-status"),

    # Resources section
    ("/resources/blog", "resources-blog"),
    ("/resources/testimonials", "resources-testimonials"),
    ("/resources/guides", "resources-guides"),
    ("/resources/press-release", "resources-press-release"),
    ("/resources/gallery", "resources-gallery"),
    ("/resources/become-partner", "resources-become-partner"),
    ("/resources/faqs", "resources-faqs"),

    # Pricing section
    ("/pricing/individuals", "pricing-individuals"),
    ("/pricing/businesses", "pricing-businesses"),
    ("/pricing/whitelabels", "pricing-whitelabels"),
    ("/pricing/payment-accounts", "pricing-payment-accounts"),

    # Contact section
    ("/contact/contact-us", "contact-contact-us"),
    ("/contact/about-us", "contact-about-us"),
]

VIEWPORTS = [
    {"name": "mobile", "width": 375, "height": 812},   # iPhone 14 size
    {"name": "tablet", "width": 768, "height": 1024},  # iPad portrait
]

def capture_screenshots():
    """Capture screenshots of all pages at all viewport sizes"""

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        for viewport in VIEWPORTS:
            print(f"\n{'='*60}")
            print(f"Capturing {viewport['name']} screenshots ({viewport['width']}px)")
            print(f"{'='*60}")

            context = browser.new_context(
                viewport={"width": viewport["width"], "height": viewport["height"]},
                device_scale_factor=2  # Retina quality
            )
            page = context.new_page()

            success_count = 0
            error_count = 0

            for path, name in PAGES:
                url = f"{BASE_URL}{path}"
                screenshot_path = os.path.join(SCREENSHOT_DIR, viewport["name"], f"{name}.png")

                try:
                    print(f"  [{success_count + error_count + 1}/{len(PAGES)}] {path}...", end=" ")

                    # Navigate and wait for page to fully load
                    page.goto(url, wait_until="networkidle", timeout=30000)

                    # Extra wait for animations to settle
                    page.wait_for_timeout(1000)

                    # Capture full page screenshot
                    page.screenshot(path=screenshot_path, full_page=True)

                    print("OK")
                    success_count += 1

                except Exception as e:
                    print(f"FAILED: {str(e)[:50]}")
                    error_count += 1

            print(f"\n  Summary: {success_count} success, {error_count} errors")
            context.close()

        browser.close()

    print(f"\n{'='*60}")
    print(f"Screenshots saved to: {SCREENSHOT_DIR}")
    print(f"{'='*60}")

if __name__ == "__main__":
    capture_screenshots()
