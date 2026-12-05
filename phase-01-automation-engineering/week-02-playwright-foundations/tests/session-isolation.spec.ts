import { test, expect } from '@playwright/test';

test('verify local storage isolation between contexts', async ({ browser }) => {
  const contextA = await browser.newContext();
  const contextB = await browser.newContext();

  try {
    const pageA = await contextA.newPage();
    const pageB = await contextB.newPage();

    await pageA.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');
    await pageB.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

    // Store Rahim's data in Context A
    await pageA.evaluate(() => {
      localStorage.setItem('user', 'Rahim');
    });

    // Store Karim's data in Context B
    await pageB.evaluate(() => {
      localStorage.setItem('user', 'Karim');
    });

    // Verify each context has its own data
    await expect.poll(() =>
      pageA.evaluate(() => localStorage.getItem('user'))
    ).toBe('Rahim');

    await expect.poll(() =>
      pageB.evaluate(() => localStorage.getItem('user'))
    ).toBe('Karim');
  } finally {
    await contextA.close();
    await contextB.close();
  }
});