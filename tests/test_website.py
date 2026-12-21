"""Run after mise run website-build. All browser requests stay offline."""
import runpy
import unittest
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'website/dist'
browser_executable = runpy.run_path(str(ROOT / 'resume/export-resume.py'))['browser_executable']


class WebsiteTests(unittest.TestCase):
    def test_demo_policies_are_not_published_or_linked(self):
        pages = list(DIST.rglob('*.html'))
        self.assertTrue(pages)
        for page in pages:
            with self.subTest(page=page.relative_to(DIST)):
                html = page.read_text()
                self.assertFalse('AstroWind LLC' in html or 'This Privacy Policy is just a Demo' in html)
                self.assertFalse('href="/privacy"' in html or 'href="/terms"' in html)

    def test_work_has_one_page_title_and_nested_case_studies(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=browser_executable())
            page = browser.new_page()
            page.route('**/*', lambda route: route.abort())
            page.set_content((DIST / 'work/index.html').read_text())
            self.assertEqual(page.locator('h1').count(), 1)
            studies = page.locator('main article.study').all()
            self.assertTrue(studies)
            for study in studies:
                self.assertEqual(study.locator('header h2').count(), 1)
                sections = study.locator('section').all()
                self.assertTrue(sections)
                for section in sections:
                    self.assertEqual(section.locator('h3').count(), 1)
            browser.close()

    def test_contact_handles_verification_rejection_and_acceptance(self):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=browser_executable())
            page = browser.new_page()
            page.route('**/*', lambda route: route.abort())
            page.set_content((DIST / 'contact/index.html').read_text())
            page.evaluate('''() => {
                window.requests = 0;
                window.fetch = async () => new Response(null, {status: ++requests === 1 ? 503 : 200});
            }''')
            page.fill('#name', 'Test User')
            page.fill('#email', 'test@example.org')
            page.fill('#message', 'Test message')
            status = page.locator('#form-status')
            page.click('#submit-btn')
            expect(status).to_have_class('form-status is-error')
            self.assertEqual(page.evaluate('requests'), 0)
            page.locator('form').evaluate('''form => form.insertAdjacentHTML('beforeend',
                '<input type="hidden" name="cf-turnstile-response" value="mock">')''')
            page.click('#submit-btn')
            expect(status).to_have_class('form-status is-error')
            expect(page.locator('#message')).to_have_value('Test message')
            page.click('#submit-btn')
            expect(status).to_have_class('form-status is-success')
            expect(page.locator('#message')).to_have_value('')
            self.assertEqual(page.evaluate('requests'), 2)
            browser.close()


if __name__ == '__main__':
    unittest.main()
