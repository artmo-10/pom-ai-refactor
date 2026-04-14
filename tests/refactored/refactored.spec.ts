import { test, expect } from '@playwright/test';
import { LoginPage }              from './pages/LoginPage';
import { SecureAreaPage }         from './pages/SecureAreaPage';
import { HomePage }               from './pages/HomePage';
import { AddRemoveElementsPage }  from './pages/AddRemoveElementsPage';
import { ForgotPasswordPage }     from './pages/ForgotPasswordPage';
import { DropdownPage }           from './pages/DropdownPage';
import { CheckboxesPage }         from './pages/CheckboxesPage';

const VALID_USERNAME   = 'tomsmith';
const VALID_PASSWORD   = 'SuperSecretPassword!';
const INVALID_USERNAME = 'wronguser';
const INVALID_PASSWORD = 'wrongpass';
const TEST_EMAIL       = 'test@test.com';

test.describe('Refactored E2E Tests (Page Object Model)', () => {

  test('TC1 - full login, logout and login again flow', async ({ page }) => {
    const loginPage      = new LoginPage(page);
    const secureAreaPage = new SecureAreaPage(page);

    await loginPage.goto();
    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    expect(await loginPage.getFlashMessageText()).toContain('You logged into a secure area!');

    await secureAreaPage.clickLogout();

    expect(await loginPage.getFlashMessageText()).toContain('You logged out');

    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    expect(await loginPage.getFlashMessageText()).toContain('You logged into a secure area!');
  });


  test('TC2 - login with invalid credentials then valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(INVALID_USERNAME, INVALID_PASSWORD);

    expect(await loginPage.getFlashMessageText()).toContain('Your username is invalid!');

    await loginPage.login(VALID_USERNAME, VALID_PASSWORD);

    expect(await loginPage.getFlashMessageText()).toContain('You logged into a secure area!');
  });


  test('TC3 - add/remove elements multiple times', async ({ page }) => {
    const homePage              = new HomePage(page);
    const addRemoveElementsPage = new AddRemoveElementsPage(page);

    await homePage.goto();
    await homePage.navigateToAddRemoveElements();

    await addRemoveElementsPage.addElements(3);
    expect(await addRemoveElementsPage.getAddedElementsCount()).toBe(3);

    await addRemoveElementsPage.deleteElementAtIndex(0);
    await addRemoveElementsPage.deleteElementAtIndex(0);
    expect(await addRemoveElementsPage.getAddedElementsCount()).toBe(1);

    await addRemoveElementsPage.clickAddElement();
    expect(await addRemoveElementsPage.getAddedElementsCount()).toBe(2);
  });


  test('TC4 - forgot password + navigation + validation', async ({ page }) => {
    const homePage          = new HomePage(page);
    const forgotPasswordPage = new ForgotPasswordPage(page);
    const dropdownPage      = new DropdownPage(page);
    const checkboxesPage    = new CheckboxesPage(page);

    await homePage.goto();
    await homePage.navigateToForgotPassword();
    await forgotPasswordPage.submitForgotPassword(TEST_EMAIL);

    expect(await forgotPasswordPage.getPageHeadingText()).toContain('Internal Server Error');

    await homePage.goto();
    await homePage.navigateToDropdown();
    await dropdownPage.selectOptionByValue('1');

    expect(await dropdownPage.getSelectedValue()).toBe('1');

    await homePage.goto();
    await homePage.navigateToCheckboxes();
    await checkboxesPage.clickCheckboxAtIndex(0);

    expect(await checkboxesPage.isCheckboxCheckedAtIndex(0)).toBeTruthy();
  });

});