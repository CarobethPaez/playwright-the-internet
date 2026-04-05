const path = require('path')

class UploadPage {
  constructor(page) {
    this.page = page
    this.fileInput = page.locator('#file-upload')
    this.uploadButton = page.locator('#file-submit')
    this.uploadedFileName = page.locator('#uploaded-files')
  }

  async navigate() {
    await this.page.goto('/upload')
  }

  async uploadFile(filename) {
    const filePath = path.join(__dirname, '../test-data', filename)
    await this.fileInput.setInputFiles(filePath)
    await this.uploadButton.click()
  }

  async getUploadedFileName() {
    await this.uploadedFileName.waitFor({ state: 'visible' })
    return this.uploadedFileName.textContent()
  }
}

module.exports = UploadPage