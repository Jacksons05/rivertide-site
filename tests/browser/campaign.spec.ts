import {test, expect} from '@playwright/test';

test('campaign source survives the sample handoff and edits', async ({page}) => {
  await page.goto('/?utm_source=tiktok&utm_campaign=private');
  const link = page.locator('.demo-handoff');
  const expected = (params: Record<string, string>) => {
    const url = new URL('https://rivertide-app.jackson-g-sheehan.chatgpt.site/demo');
    url.search = new URLSearchParams(params).toString();
    return url.href;
  };
  await expect(link).toHaveAttribute('href', expected({
    utm_source: 'tiktok', amount: '15000', date: '2026-10-15',
  }));
  await page.getByRole('button', {name: /Buy in May/}).click();
  await expect(link).toHaveAttribute('href', expected({
    utm_source: 'tiktok', amount: '15000', date: '2027-05-15',
  }));
  await page.locator('#purchase-amount').fill('0');
  await expect(link).toHaveAttribute('href', expected({utm_source: 'tiktok'}));
  await expect(page.locator('a[href*="#beta-feedback"]')).toHaveAttribute('href', /\?utm_source=tiktok#beta-feedback$/);
});

test('secondary page handoff only forwards approved sources', async ({page}) => {
  for (const source of ['chamber', 'email', 'unknown']) {
    await page.goto('/how-it-works?utm_source=' + source);
    const links = page.getByRole('link', {name: /^Try a sample/});
    await expect(links).toHaveCount(2);
    const expectedHref = source === 'unknown' ? /\/demo$/ : new RegExp('/demo\\?utm_source=' + source + '$');
    for (const link of await links.all()) await expect(link).toHaveAttribute('href', expectedHref);
  }
});
