const { test, expect } = require('@playwright/test')
const UploadPage = require('../pages/UploadPage')

test.describe('File Upload', () => {

  test('debería subir un archivo correctamente', async ({ page }) => {
    const uploadPage = new UploadPage(page)
    await uploadPage.navigate()
    await uploadPage.uploadFile('test-file.txt')
    const uploadedName = await uploadPage.getUploadedFileName()
    expect(uploadedName.trim()).toBe('test-file.txt')
  })

})