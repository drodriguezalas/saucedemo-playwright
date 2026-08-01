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