import { test as base, expect } from '@playwright/test'

export const test = base.extend({
  page: async ({ page }, use) => {
    const errors: string[] = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url())
    })
    page.on('requestfailed', (request) => {
      const reason = request.failure()?.errorText ?? 'Request failed'
      // Navigating away may cancel a pending image or font.
      if (!/abort|cancel/i.test(reason)) errors.push(reason + ' ' + request.url())
    })
    await use(page)
    expect(errors).toEqual([])
  },
})

export { expect }
