import { test, expect } from '@playwright/test';

test('verify two isolated browser contexts', async ({ browser }) => {

  // Create Context A
const contextA = await browser.newContext();

  // Create Context B
const contextB = await browser.newContext();

  // Create a page for each context
const pageA = await contextA.newPage();
const pageB = await contextB.newPage();

  // Navigate both pages to Rysenova login
await pageA.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');
await pageB.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  // Verify both pages
await expect(pageA).toHaveURL('https://trms.rn-fe-stage.hq.kuiperz.dev/login');
await expect(pageB).toHaveURL('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

  // Close both contexts
await contextA.close();
await contextB.close();

});