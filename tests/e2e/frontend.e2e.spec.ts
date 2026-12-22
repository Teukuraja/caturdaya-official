import { expect, test } from '@playwright/test'
import { getPayload } from 'payload'

import config from '../../src/payload.config.js'

const PUBLIC_ROUTES = ['/', '/about', '/services', '/projects', '/partners', '/contact'] as const

const VIEWPORTS = [
  { name: '1280px', width: 1280, height: 800 },
  { name: '768px', width: 768, height: 1024 },
  { name: '350px', width: 350, height: 800 },
] as const

const E2E_SUBJECT_PREFIX = '[e2e-stage6]'

test.describe('Frontend public site & interactions', () => {
  test.afterAll(async () => {
    const payload = await getPayload({ config })
    try {
      await payload.delete({
        collection: 'contact-submissions',
        where: {
          subject: {
            contains: E2E_SUBJECT_PREFIX,
          },
        },
        overrideAccess: true,
      })
    } finally {
      await payload.destroy()
    }
  })

  for (const vp of VIEWPORTS) {
    test.describe(`viewport ${vp.name}`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height } })

      test('loads all 6 public pages with zero console errors and zero horizontal scroll', async ({
        page,
      }) => {
        const consoleErrors: string[] = []
        const pageErrors: string[] = []

        page.on('console', (msg) => {
          if (msg.type() === 'error') {
            consoleErrors.push(msg.text())
          }
        })
        page.on('pageerror', (err) => {
          pageErrors.push(err.message)
        })

        for (const route of PUBLIC_ROUTES) {
          const response = await page.goto(route, { waitUntil: 'networkidle' })
          expect(response?.status(), `HTTP status for ${route}`).toBe(200)

          const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
          )
          expect(
            overflow,
            `Horizontal overflow on ${route} at ${vp.name} (${overflow}px)`,
          ).toBeLessThanOrEqual(0)

          if (route === '/contact') {
            const contactImages = await page.locator('main img').count()
            expect(contactImages, 'Contact page must not render photos').toBe(0)
          }
        }

        expect(consoleErrors, `Console errors at ${vp.name}`).toEqual([])
        expect(pageErrors, `Page errors at ${vp.name}`).toEqual([])
      })

      test('search dialog opens, filters results, selects an entry, and navigates', async ({
        page,
      }) => {
        await page.goto('/', { waitUntil: 'networkidle' })

        await page.getByRole('button', { name: 'Search' }).click()
        const input = page.getByRole('combobox', { name: 'Search' })
        await expect(input).toBeVisible()

        await input.fill('Polychem')
        const option = page.getByRole('option', { name: /PT Polychem Indonesia/i })
        await expect(option).toBeVisible()
        await option.click()

        await expect(page).toHaveURL(/\/partners$/)
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      })

      test('contact page switches ?topic= tab and submits form with success message', async ({
        page,
      }) => {
        await page.goto('/contact', { waitUntil: 'networkidle' })

        await page.getByRole('link', { name: 'Product Trading', exact: true }).click()
        await expect(page).toHaveURL(/\/contact\?topic=Product(\+|%20)Trading/)
        await expect(page.getByRole('heading', { level: 2, name: /Product Trading Enquiry/i })).toBeVisible()

        const form = page.locator('main form')
        await form.getByLabel(/Full Name/i).fill('Playwright Verifier')
        await form.getByLabel(/Email Address/i).fill('verifier@caturdaya.co.id')
        await form.getByLabel(/Company/i).fill('PT Uji Migrasi')
        await form.getByLabel(/Subject/i).fill(`${E2E_SUBJECT_PREFIX} ${vp.name}`)
        await form.getByLabel(/Message/i).fill(`Automated Playwright check at ${vp.name}.`)

        await form.getByRole('button', { name: /Send Message/i }).click()

        const statusBox = page.locator('main [role="status"]')
        await expect(statusBox).toBeVisible({ timeout: 15_000 })
        await expect(statusBox).toContainText('Message sent')
      })
    })
  }

  test('private API endpoints reject unauthenticated reads', async ({ request }) => {
    const contactRes = await request.get('/api/contact-submissions')
    expect(contactRes.status()).toBe(403)

    const usersRes = await request.get('/api/users')
    expect(usersRes.status()).toBe(403)
  })
})
