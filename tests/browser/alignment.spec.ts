import {test,expect} from '@playwright/test';
test('approved homepage and sample handoff',async({page},info)=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/See what today’s decisions/})).toBeVisible();
 await expect(page.locator('.demo-result')).toHaveCSS('background-color','rgb(27, 27, 27)');
 await page.locator('#buy-may').click();
 await page.locator('#purchase-amount').fill('12000');
 const url=new URL((await page.locator('.demo-handoff').getAttribute('href'))!);
 expect(url.pathname).toBe('/demo');expect(url.searchParams.get('amount')).toBe('12000');expect(url.searchParams.get('date')).toBe('2027-05-15');
 await expect(page.getByRole('link',{name:'Use my own numbers'})).toHaveAttribute('href',/\/demo\?view=plan$/);
 const sizes=await page.locator('body *').evaluateAll(els=>[...new Set(els.filter(el=>el.getClientRects().length).map(el=>getComputedStyle(el).fontSize))].sort());
 expect(sizes).toEqual(['16px','32px']);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.screenshot({path:info.outputPath('approved-home.png'),fullPage:true});
 await page.locator('#purchase-amount').fill('1000001');
 await expect(page.locator('#handoff-note')).toBeVisible();
 expect(new URL((await page.locator('.demo-handoff').getAttribute('href'))!).search).toBe('');
});
