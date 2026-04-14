import { type Page, type Locator } from '@playwright/test';

export class AddRemoveElementsPage {
  readonly page: Page;
  readonly addElementButton: Locator;
  readonly addedElements: Locator;

  constructor(page: Page) {
    this.page = page;
    this.addElementButton = page.getByRole('button', { name: 'Add Element' });
    this.addedElements    = page.locator('.added-manually');
  }

  async goto(): Promise<void> {
    await this.page.goto('/add_remove_elements/');
  }

  async clickAddElement(): Promise<void> {
    await this.addElementButton.click();
  }

  async addElements(count: number): Promise<void> {
    for (let i = 0; i < count; i++) {
      await this.clickAddElement();
    }
  }

  async deleteElementAtIndex(index: number): Promise<void> {
    await this.addedElements.nth(index).click();
  }

  async getAddedElementsCount(): Promise<number> {
    return this.addedElements.count();
  }
}