import { test, expect } from '@playwright/test';

test.describe('Legacy Long E2E Tests (Spaghetti Code)', () => {

  test('TC1 - full login, logout and login again flow', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.fill('input[type="text"]', 'tomsmith');
    await page.fill('input[type="password"]', 'SuperSecretPassword!');
    await page.click('button.radius');

    await page.waitForTimeout(2000);

    let msg = await page.locator('#flash').textContent();
    expect(msg).toContain('You logged into a secure area!');

    await page.click('a.button.secondary.radius');

    await page.waitForTimeout(2000);

    msg = await page.locator('#flash').textContent();
    expect(msg).toContain('You logged out');

    // login again
    await page.fill('input[type="text"]', 'tomsmith');
    await page.fill('input[type="password"]', 'SuperSecretPassword!');
    await page.click('button.radius');

    await page.waitForTimeout(2000);

    msg = await page.locator('#flash').textContent();
    expect(msg).toContain('You logged into a secure area!');
  });


  test('TC2 - login with invalid credentials then valid credentials', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/login');

    await page.fill('input[type="text"]', 'wronguser');
    await page.fill('input[type="password"]', 'wrongpass');
    await page.click('button.radius');

    await page.waitForTimeout(2000);

    let msg = await page.locator('#flash').textContent();
    expect(msg).toContain('Your username is invalid!');

    // try again with valid credentials
    await page.fill('input[type="text"]', 'tomsmith');
    await page.fill('input[type="password"]', 'SuperSecretPassword!');
    await page.click('button.radius');

    await page.waitForTimeout(2000);

    msg = await page.locator('#flash').textContent();
    expect(msg).toContain('You logged into a secure area!');
  });


  test('TC3 - add/remove elements multiple times', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.click('a[href="/add_remove_elements/"]');

    await page.waitForTimeout(2000);

    await page.click('button[onclick="addElement()"]');
    await page.click('button[onclick="addElement()"]');
    await page.click('button[onclick="addElement()"]');

    await page.waitForTimeout(1000);

    const elements = page.locator('.added-manually');

    expect(await elements.count()).toBe(3);

    await elements.nth(0).click();
    await elements.nth(0).click();

    await page.waitForTimeout(1000);

    expect(await elements.count()).toBe(1);

    await page.click('button[onclick="addElement()"]');

    await page.waitForTimeout(1000);

    expect(await elements.count()).toBe(2);
  });


  test('TC4 - forgot password + navigation + validation', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/');

    await page.click('a[href="/forgot_password"]');

    await page.waitForTimeout(2000);

    await page.fill('#email', 'test@test.com');

    await page.click('#form_submit');

    await page.waitForTimeout(2000);

    const errorText = await page.locator('h1').textContent();
    expect(errorText).toContain('Internal Server Error');

    // go back to home
    await page.goto('https://the-internet.herokuapp.com/');

    await page.click('a[href="/dropdown"]');

    await page.waitForTimeout(2000);

    await page.selectOption('#dropdown', '1');

    const value = await page.locator('#dropdown').inputValue();
    expect(value).toBe('1');

    await page.goto('https://the-internet.herokuapp.com/');

    await page.click('a[href="/checkboxes"]');

    await page.waitForTimeout(2000);

    const checkboxes = page.locator('input[type="checkbox"]');

    await checkboxes.nth(0).click();

    expect(await checkboxes.nth(0).isChecked()).toBeTruthy();
  });

});