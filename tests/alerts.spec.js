const { test, expect } = require('@playwright/test')
const AlertsPage = require('../pages/AlertsPage')

test.describe('JavaScript Alerts', () => {

  test('debería aceptar un JS Alert', async ({ page }) => {
    const alertsPage = new AlertsPage(page)
    await alertsPage.navigate()
    await alertsPage.handleJsAlert()
    const result = await alertsPage.getResultText()
    expect(result).toContain('You successfully clicked an alert')
  })

  test('debería aceptar un JS Confirm', async ({ page }) => {
    const alertsPage = new AlertsPage(page)
    await alertsPage.navigate()
    await alertsPage.handleJsConfirmAccept()
    const result = await alertsPage.getResultText()
    expect(result).toContain('You clicked: Ok')
  })

  test('debería cancelar un JS Confirm', async ({ page }) => {
    const alertsPage = new AlertsPage(page)
    await alertsPage.navigate()
    await alertsPage.handleJsConfirmDismiss()
    const result = await alertsPage.getResultText()
    expect(result).toContain('You clicked: Cancel')
  })

  test('debería ingresar texto en un JS Prompt', async ({ page }) => {
    const alertsPage = new AlertsPage(page)
    await alertsPage.navigate()
    await alertsPage.handleJsPrompt('Hola Playwright')
    const result = await alertsPage.getResultText()
    expect(result).toContain('You entered: Hola Playwright')
  })

})