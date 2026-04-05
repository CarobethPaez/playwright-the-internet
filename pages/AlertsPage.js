class AlertsPage {
  constructor(page) {
    this.page = page
    this.jsAlertButton = page.locator("button[onclick='jsAlert()']")
    this.jsConfirmButton = page.locator("button[onclick='jsConfirm()']")
    this.jsPromptButton = page.locator("button[onclick='jsPrompt()']")
    this.resultText = page.locator('#result')
  }

  async navigate() {
    await this.page.goto('/javascript_alerts')
  }

  async handleJsAlert() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept()
    })
    await this.jsAlertButton.click()
  }

  async handleJsConfirmAccept() {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept()
    })
    await this.jsConfirmButton.click()
  }

  async handleJsConfirmDismiss() {
    this.page.once('dialog', async (dialog) => {
      await dialog.dismiss()
    })
    await this.jsConfirmButton.click()
  }

  async handleJsPrompt(text) {
    this.page.once('dialog', async (dialog) => {
      await dialog.accept(text)
    })
    await this.jsPromptButton.click()
  }

  async getResultText() {
    await this.resultText.waitFor({ state: 'visible' })
    return this.resultText.textContent()
  }
}

module.exports = AlertsPage