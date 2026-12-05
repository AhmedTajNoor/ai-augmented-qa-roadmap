// Requirements:
// 1. Create two independent browser contexts.
// 2. Add a cookie named session_user with value Rahim to Context A.
// 3. Add the same cookie name with value Karim to Context B.
// 4. Read cookies from both contexts.
// 5. Assert that each context has its own cookie value.
// 6. Close both contexts safely using finally.
import { test, expect } from '@playwright/test';

test('verify cookie isolation between contexts', async ({ browser }) => {
    const contextA = await browser.newContext();
    const contextB = await browser.newContext();

    try {
        const pageA = await contextA.newPage();
        const pageB = await contextB.newPage();

        await pageA.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');
        await pageB.goto('https://trms.rn-fe-stage.hq.kuiperz.dev/login');

        // Add cookie to Context A
        await contextA.addCookies([
            {
                name: 'session_user',
                value: 'Rahim',
                domain: 'trms.rn-fe-stage.hq.kuiperz.dev',
                path: '/',
            },
        ]);

        // Add cookie to Context B
        await contextB.addCookies([
            {
                name: 'session_user',
                value: 'Karim',
                domain: 'trms.rn-fe-stage.hq.kuiperz.dev',
                path: '/',
            },
        ]);

        // Verify each context has its own cookie

        const cookiesA = await contextA.cookies();
        const cookiesB = await contextB.cookies();
        const rahimCookie = cookiesA.find(
            cookie => cookie.name === 'session_user'
        );

        const karimCookie = cookiesB.find(
            cookie => cookie.name === 'session_user'
        );

        expect(rahimCookie?.value).toBe('Rahim');
        expect(karimCookie?.value).toBe('Karim');
        expect(rahimCookie?.value).not.toBe('Karim');
        expect(karimCookie?.value).not.toBe('Rahim');
    } finally {
        await contextA.close();
        await contextB.close();
    }
});

