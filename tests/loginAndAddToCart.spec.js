const { test, expect } = require('@playwright/test');

test('Login and add iPhone X to cart', async ({ page }) => {
  // Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  // Dismiss modal if present
  try {
    await page.locator('#myModal .btn-close').click({ timeout: 2000 });
  } catch (e) {
    // Modal not present or close button not found
  }

  // Fill in username
  await page.fill('#username', 'rahulshettyacademy');

  // Fill in password
  await page.fill('#password', 'Learning@830$3mK2');

  // Select user type - Admin (default is checked, but ensure)
  await page.check('input[value="admin"]');

  // Select Consultant from dropdown
  await page.selectOption('select', 'consult');

  // Check terms and conditions
  await page.check('#terms');

  // Click sign in
  await page.click('#signInBtn');

  // Wait for page to load
  await page.waitForLoadState('networkidle');

  // Find iPhone X and add to cart
  // Assuming the product cards have class 'card' and contain 'iphone X'
  const iphoneCard = page.locator('.card').filter({ hasText: 'iphone X' });
  await iphoneCard.locator('button').filter({ hasText: 'Add' }).click();

  // Go to checkout
  await page.click('.nav-link.btn.btn-primary'); // Checkout button

  // Confirm iPhone X is in cart
  await expect(page.locator('table').filter({ hasText: 'iPhone X' })).toBeVisible();
});