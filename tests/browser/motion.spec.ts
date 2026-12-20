import {test, expect} from '@playwright/test';

// The rest of the suite runs with reduced motion. This file checks the animated path ends in the same state.
test.use({reducedMotion: 'no-preference'});

test('animated chart and count-up settle on the exact sample values', async ({page}) => {
  await page.goto('/');
  await page.locator('#example').scrollIntoViewIfNeeded();
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
  await expect(page.locator('#purchase-chart .chart-lines')).toHaveCSS('clip-path', /^(inset\(0px\)|none)$/, {timeout: 3000});
  await page.locator('#buy-may').click();
  await expect(page.locator('#march-value')).toHaveText('$6,500');
  await expect(page.locator('.demo-answer')).not.toHaveAttribute('aria-busy', /.*/);
  await expect(page.locator('#baseline-low')).toContainText('Shared low');
  await page.locator('#buy-october').click();
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
  await expect(page.locator('#purchase-chart circle')).toHaveCount(2);
});

test('sections reveal, the scroll bar appears after the opening, and the play cover starts the video', async ({page}, info) => {
  await page.goto('/');
  const bar = page.locator('.rt-scrollbar');
  await expect(bar).toHaveAttribute('inert', '');
  await page.locator('.home-after').last().scrollIntoViewIfNeeded();
  await expect(bar).toHaveClass(/is-on/);
  await expect(bar).not.toHaveAttribute('inert', /.*/);
  await expect(bar.getByRole('link', {name: 'Build a trial plan'})).toHaveAttribute('href', /\/demo\?view=plan$/);
  await expect(page.locator('.home-after').last()).toHaveClass(/is-in/);
  const visibleCut = info.project.name === 'mobile' ? '.walkthrough-tall' : '.walkthrough-wide';
  const play = page.locator(`${visibleCut} .rt-play`);
  await play.scrollIntoViewIfNeeded();
  await expect(play).toHaveAccessibleName(info.project.name === 'mobile' ? 'Watch the walkthrough · 0:36' : 'Watch the walkthrough · 0:50');
  await play.click();
  await expect(play).toBeHidden();
  await expect(page.locator(`${visibleCut} video`)).toHaveJSProperty('controls', true);
});
