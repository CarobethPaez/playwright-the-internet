const { test, expect } = require('@playwright/test')
const LoginPage = require('../pages/LoginPage')
const users = require('../test-data/users')

test.describe('Login', () => {

  test('debería iniciar sesión con credenciales válidas', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.navigate()
    await loginPage.login(users.validUser.username, users.validUser.password)
    expect(await loginPage.isLoginSuccessful()).toBeTruthy()
  })

  test('debería mostrar error con credenciales inválidas', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.navigate()
    await loginPage.login(users.invalidUser.username, users.invalidUser.password)
    expect(await loginPage.isLoginFailed()).toBeTruthy()
  })

 test('debería mostrar error con contraseña incorrecta', async ({ page }) => {
  const loginPage = new LoginPage(page)
  await loginPage.navigate()
  await loginPage.login(users.validUser.username, 'wrongpassword')
  expect(await loginPage.isLoginFailed()).toBeTruthy()
})

  test('debería mostrar error con usuario incorrecto', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await loginPage.navigate()
    await loginPage.login('wronguser', users.validUser.password)
    const message = await loginPage.getFlashMessage()
    expect(message).toContain('Your username is invalid')
  })

})