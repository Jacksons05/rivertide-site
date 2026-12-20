import {test, expect} from '@playwright/test';

test('ski shop sample switches the season, numbers and app handoff', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
  await page.locator('[data-sample="ski"]').click();
  await expect(page.locator('[data-sample="ski"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sample-question')).toHaveText('Buy in October or wait until February?');
  await expect(page.locator('#purchase-help')).toHaveText('Sample ski shop with a $6,000 cash cushion');
  await expect(page.locator('#march-value')).toHaveText('−$6,100');
  await expect(page.locator('#low-month')).toHaveText('November');
  await expect(page.locator('#buy-may')).toContainText('Buy in February');
  await page.locator('#buy-may').click();
  await expect(page.locator('#march-value')).toHaveText('$8,900');
  const url = new URL((await page.locator('.demo-handoff').getAttribute('href'))!);
  expect(url.searchParams.get('sample')).toBe('ski');
  expect(url.searchParams.get('date')).toBe('2027-02-15');
  await page.locator('[data-sample="charter"]').click();
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
  await expect(page.locator('#buy-may')).toContainText('Buy in May');
  const back = new URL((await page.locator('.demo-handoff').getAttribute('href'))!);
  expect(back.searchParams.get('sample')).toBeNull();
});

test('founding pilot request opens a prefilled email', async ({page}) => {
  await page.goto('/');
  const link = page.getByRole('link', {name: 'Request a pilot call'});
  await expect(link).toHaveAttribute('href', /^mailto:.+subject=River%20Tide%20founding%20pilot/);
});

test('founder note appears on Why River Tide', async ({page}) => {
  await page.goto('/why');
  await expect(page.getByRole('heading', {name: 'From the founder'})).toBeVisible();
});

test('the walkthrough ends with a next step', async ({page}, info) => {
  await page.goto('/');
  const cut = info.project.name === 'mobile' ? '.walkthrough-tall' : '.walkthrough-wide';
  const end = page.locator(`${cut} .rt-video-end`);
  await expect(end).toBeHidden();
  await page.locator(`${cut} video`).evaluate(v => v.dispatchEvent(new Event('ended')));
  await expect(end).toBeVisible();
  await expect(end.getByRole('link', {name: 'Try the sample'})).toHaveAttribute('href', '#example');
  await end.getByRole('button', {name: 'Watch again'}).click();
  await expect(end).toBeHidden();
});

test('campaign links open the selected sample, with charter as the fallback', async ({page}) => {
  await page.goto('/?sample=ski&utm_source=tiktok#example');
  await expect(page.locator('[data-sample="ski"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#march-value')).toHaveText('−$6,100');
  const handoff = new URL((await page.locator('.demo-handoff').getAttribute('href'))!);
  expect(handoff.searchParams.get('sample')).toBe('ski');
  expect(handoff.searchParams.get('utm_source')).toBe('tiktok');

  await page.goto('/?sample=unknown#example');
  await expect(page.locator('[data-sample="charter"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
});
