class LoginPage {
  constructor(page) {
    this.page = page
    this.usernameInput = page.locator('#username')
    this.passwordInput = page.locator('#password')
    this.loginButton = page.locator('button[type="submit"]')
    this.flashMessage = page.locator('#flash')
    this.errorMessage = page.locator('.flash.error')
    this.successMessage = page.locator('.flash.success')
  }

  async navigate() {
    await this.page.goto('/login')
  }

  async login(username, password) {
  await this.page.waitForLoadState('domcontentloaded')
  await this.usernameInput.waitFor({ state: 'visible' })
  await this.usernameInput.fill(username)
  await this.passwordInput.fill(password)
  await this.loginButton.click()
}

  async getFlashMessage() {
  await this.flashMessage.waitFor({ state: 'visible' })
  // Extrae solo el texto ignorando el botón de cerrar
  return this.page.evaluate(() => {
    const flash = document.querySelector('#flash')
    return flash ? flash.innerText.replace('×', '').trim() : ''
  })
}

  async isLoginSuccessful() {
  try {
    await this.page.waitForURL('**/secure', { timeout: 10000 })
    return true
  } catch {
    return false
  }
}

  async isLoginFailed() {
  try {
    await this.errorMessage.waitFor({ state: 'visible', timeout: 5000 })
    return this.errorMessage.isVisible()
  } catch {
    return false
  }
}
}

module.exports = LoginPage