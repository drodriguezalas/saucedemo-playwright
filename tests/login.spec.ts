import { test, expect } from '@playwright/test';

test('el usuario puede iniciar sesión con credenciales válidas', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('muestra un error con credenciales inválidas', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.getByPlaceholder('Username').fill('usuario_incorrecto');
  await page.getByPlaceholder('Password').fill('clave_incorrecta');
  await page.getByRole('button', { name: 'Login' }).click();

  const mensajeError = page.locator('[data-test="error"]');

  await expect(mensajeError).toBeVisible();
  await expect(mensajeError).toContainText(
    'Username and password do not match'
  );
});