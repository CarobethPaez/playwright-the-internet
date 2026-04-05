class DragDropPage {
  constructor(page) {
    this.page = page
    this.boxA = page.locator('#column-a')
    this.boxB = page.locator('#column-b')
    this.boxAHeader = page.locator('#column-a header')
    this.boxBHeader = page.locator('#column-b header')
  }

  async navigate() {
    await this.page.goto('/drag_and_drop')
  }

  async dragAtoB() {
    await this.page.evaluate(() => {
      function createEvent(type, options = {}) {
        const event = new MouseEvent(type, {
          bubbles: true,
          cancelable: true,
          ...options,
        })
        return event
      }

      const source = document.querySelector('#column-a')
      const target = document.querySelector('#column-b')
      const sourceRect = source.getBoundingClientRect()
      const targetRect = target.getBoundingClientRect()

      source.dispatchEvent(createEvent('mousedown', {
        clientX: sourceRect.x + sourceRect.width / 2,
        clientY: sourceRect.y + sourceRect.height / 2,
      }))
      source.dispatchEvent(createEvent('dragstart', {
        clientX: sourceRect.x + sourceRect.width / 2,
        clientY: sourceRect.y + sourceRect.height / 2,
      }))
      target.dispatchEvent(createEvent('dragover', {
        clientX: targetRect.x + targetRect.width / 2,
        clientY: targetRect.y + targetRect.height / 2,
      }))
      target.dispatchEvent(createEvent('drop', {
        clientX: targetRect.x + targetRect.width / 2,
        clientY: targetRect.y + targetRect.height / 2,
      }))
      source.dispatchEvent(createEvent('dragend', {
        clientX: targetRect.x + targetRect.width / 2,
        clientY: targetRect.y + targetRect.height / 2,
      }))
    })
    await this.page.waitForTimeout(500)
  }

  async getBoxAText() {
    return this.boxAHeader.textContent()
  }

  async getBoxBText() {
    return this.boxBHeader.textContent()
  }
}

module.exports = DragDropPage