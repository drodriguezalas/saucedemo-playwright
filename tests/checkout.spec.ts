import { test, expect } from '@playwright/test';

test('el usuario puede iniciar el proceso de checkout', async ({ page }) => {
  // Abrir la tienda e iniciar sesión
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Agregar un producto
  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  // Abrir el carrito
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Iniciar checkout
  await page.locator('[data-test="checkout"]').click();

  // Verificar que llegamos al formulario
  await expect(page).toHaveURL(/checkout-step-one\.html/);

  await expect(page.getByPlaceholder('First Name')).toBeVisible();
  await expect(page.getByPlaceholder('Last Name')).toBeVisible();
  await expect(page.getByPlaceholder('Zip/Postal Code')).toBeVisible();
});

test('el usuario puede completar sus datos de checkout', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();

  // Completar los datos del comprador
  await page.locator('[data-test="firstName"]').fill('Daniel');
  await page.locator('[data-test="lastName"]').fill('Rodriguez');
  await page.locator('[data-test="postalCode"]').fill('40101');

  await page.locator('[data-test="continue"]').click();

  // Verificar que llegamos al resumen de compra
  await expect(page).toHaveURL(/checkout-step-two\.html/);

  await expect(
    page.getByText('Sauce Labs Backpack', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Payment Information:', { exact: true })
  ).toBeVisible();
});

test('el usuario puede completar una compra', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Iniciar sesión
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Agregar producto y abrir el carrito
  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('[data-test="checkout"]').click();

  // Completar datos del comprador
  await page.locator('[data-test="firstName"]').fill('Daniel');
  await page.locator('[data-test="lastName"]').fill('Rodriguez');
  await page.locator('[data-test="postalCode"]').fill('40101');

  await page.locator('[data-test="continue"]').click();

  // Finalizar compra
  await page.locator('[data-test="finish"]').click();

  // Verificar confirmación
  await expect(page).toHaveURL(/checkout-complete\.html/);

  await expect(
    page.getByText('Thank you for your order!', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText(
      'Your order has been dispatched, and will arrive just as fast as the pony can get there!',
      { exact: true }
    )
  ).toBeVisible();
});