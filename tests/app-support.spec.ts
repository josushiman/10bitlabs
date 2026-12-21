import { expect, test } from '@playwright/test';
import { expectLegibleAtEitherEnd } from './support';

test.describe('the per-App support route', () => {
  test('Pick My Lift offers troubleshooting and a way to contact the Studio', async ({ page }) => {
    await page.goto('/apps/pick-my-lift/');

    const summary = page.getByRole('navigation', { name: 'Pick My Lift support options' });
    await expect(summary.getByRole('link', { name: 'Contact support' })).toHaveAttribute(
      'href',
      'mailto:pmlsupport@10bitlabs.co.uk'
    );
    await expect(summary.getByRole('link', { name: /purchase|refund|billing/i })).toHaveCount(0);
    await expect(summary.getByRole('link', { name: 'Report a problem' })).toHaveAttribute(
      'href',
      '/apps/pick-my-lift/support/#report-a-problem'
    );

    const [guideResponse] = await Promise.all([
      page.waitForResponse(
        (response) => new URL(response.url()).pathname === '/apps/pick-my-lift/support/'
      ),
      summary.getByRole('link', { name: 'Support guide' }).click()
    ]);
    expect(guideResponse.status()).toBe(200);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pick My Lift support');
    const header = page.locator('main article > header');
    await expect(header.locator('[data-badge] img')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://10bitlabs.co.uk/apps/pick-my-lift/support/'
    );
    await expect(page.getByRole('heading', { name: 'Troubleshooting' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Back to Pick My Lift' })).toHaveAttribute(
      'href',
      '/apps/pick-my-lift/'
    );

    const topics = header.getByRole('navigation', { name: 'Pick My Lift support topics' });
    await expect(topics.getByRole('link', { name: 'Contact support' })).toHaveAttribute(
      'href',
      'mailto:pmlsupport@10bitlabs.co.uk'
    );
    await expect(topics.getByRole('link', { name: /purchase|refund|billing/i })).toHaveCount(0);
    await topics.getByRole('link', { name: 'Report a problem' }).click();
    await expect(page).toHaveURL('/apps/pick-my-lift/support/#report-a-problem');
    await expect(page.getByRole('heading', { name: 'Report a problem' })).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'pmlsupport@10bitlabs.co.uk' })
    ).toHaveAttribute('href', 'mailto:pmlsupport@10bitlabs.co.uk');
    await expect(page.getByText(/iPhone model, iOS version and app version/)).toBeVisible();
    await expect(page.getByText(/Remove personal information/)).toBeVisible();

    await expectLegibleAtEitherEnd(page, '/apps/pick-my-lift/support/');
  });

  test('Sıra publishes its support process at a stable public route', async ({ page }) => {
    const response = await page.goto('/apps/sira/support');
    expect(response?.status()).toBe(200);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Sıra support');
    await expect(page.locator('main header [data-badge] .sira-icon')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Restore a purchase' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Refund and billing help' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Report a problem' })).toBeVisible();
  });

  test('offers direct routes to each kind of help', async ({ page }) => {
    await page.goto('/apps/sira/support');

    await expect(page.getByRole('link', { name: 'Request a refund' })).toHaveAttribute(
      'href',
      '#refund-and-billing-help'
    );
    await expect(page.getByRole('link', { name: 'Restore a purchase' })).toHaveAttribute(
      'href',
      '#restore-a-purchase'
    );
    await expect(page.getByRole('link', { name: 'Billing help', exact: true })).toHaveAttribute(
      'href',
      '#refund-and-billing-help'
    );
    await expect(page.getByRole('link', { name: 'Report a problem' })).toHaveAttribute(
      'href',
      '#report-a-problem'
    );
    await expect(page.getByRole('link', { name: 'Contact support' })).toHaveAttribute(
      'href',
      'mailto:sirasupport@10bitlabs.co.uk'
    );
  });

  test('states the billing boundary and privacy-safe reporting process', async ({ page }) => {
    await page.goto('/apps/sira/support');

    await expect(page.getByText('Sıra cannot approve, decline or process a refund.')).toBeVisible();
    await expect(page.getByText(/Do not send passwords/)).toBeVisible();
    await expect(page.locator('main')).toContainText('do not receive reference numbers');
  });

  test('is legible on a small phone and on a desktop', async ({ page }) => {
    await expectLegibleAtEitherEnd(page, '/apps/sira/support');
  });
});
