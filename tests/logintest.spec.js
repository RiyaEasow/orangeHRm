import { test, expect } from '@playwright/test';
import logindata from '../testdata/logindata.json';
import LoginPage from '../pages/LoginPage';
import LogoutPage from '../pages/LogoutPage';
import 'dotenv/config';

let loginPage;
let logoutPage;

test.beforeEach(async ({ page }) => {
    await page.goto(process.env.BASEURL);
});

test('Login with valid credentials', async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.login(logindata.username,logindata.password)
    await expect(page).toHaveTitle(logindata.expected_Title)

});

test.afterEach(async ({ page }) => {
    logoutPage = new LogoutPage(page);
    await logoutPage.logout();
});

