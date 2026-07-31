import { test, expect } from '@playwright/test';

test('el usuario puede agregar un producto al carrito', async ({ page }) => {
  // Abrir la tienda
  await page.goto('https://www.saucedemo.com/');

  // Iniciar sesión
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Agregar el Backpack al carrito
  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  // Verificar que el carrito tenga un producto
  await expect(
    page.locator('[data-test="shopping-cart-badge"]')
  ).toHaveText('1');

  // Abrir el carrito
  await page.locator('[data-test="shopping-cart-link"]').click();

  // Verificar que llegamos al carrito
  await expect(page).toHaveURL(/cart\.html/);

  // Verificar que aparezca el producto correcto
  await expect(
    page.getByText('Sauce Labs Backpack', { exact: true })
  ).toBeVisible();
});

test('el usuario puede eliminar un producto del carrito', async ({ page }) => {
  // Abrir la tienda e iniciar sesión
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Agregar el producto
  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  // Abrir el carrito
  await page.locator('[data-test="shopping-cart-link"]').click();

  const producto = page.getByText('Sauce Labs Backpack', {
    exact: true,
  });

  // Confirmar que el producto está presente
  await expect(producto).toBeVisible();

  // Eliminar el producto
  await page
    .locator('[data-test="remove-sauce-labs-backpack"]')
    .click();

  // Confirmar que desapareció
  await expect(producto).not.toBeVisible();

  // Confirmar que el contador del carrito también desapareció
  await expect(
    page.locator('[data-test="shopping-cart-badge"]')
  ).not.toBeVisible();
});