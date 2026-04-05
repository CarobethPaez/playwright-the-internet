const { test, expect } = require('@playwright/test')
const DragDropPage = require('../pages/DragDropPage')

test.describe('Drag and Drop', () => {

  test('debería arrastrar columna A hacia columna B', async ({ page }) => {
    const dragDropPage = new DragDropPage(page)
    await dragDropPage.navigate()

    const initialA = await dragDropPage.getBoxAText()
    expect(initialA.trim()).toBe('A')

    await dragDropPage.dragAtoB()

    // the-internet solo actualiza el header de la columna A tras el drag
    const afterA = await dragDropPage.getBoxAText()
    expect(afterA.trim()).toBe('B')
  })

})