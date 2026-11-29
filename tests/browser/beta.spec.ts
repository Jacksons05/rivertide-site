import {test,expect} from '@playwright/test';
test('purchase bounds retain the last valid forecast',async({page})=>{
 await page.goto('/');
 for(const invalid of ['0','-1','1000001','1.001','']){
  await page.locator('#purchase-amount').fill(invalid);
  await expect(page.locator('#purchase-amount')).toHaveAttribute('aria-invalid','true');
  await expect(page.locator('#stale-result')).toHaveText('Result still shows a $15,000 purchase in October.');
  await expect(page.locator('#purchase-chart')).toBeVisible();
  await expect(page.locator('#march-value')).toHaveText('−$8,500');
 }
 for(const valid of ['1','1.01','1000000']){
  await page.locator('#purchase-amount').fill(valid);
  await expect(page.locator('#purchase-amount')).toHaveAttribute('aria-invalid','false');
  await expect(page.locator('#stale-result')).toBeHidden();
 }
});
