import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for interacting with JavaScript alert, confirm, and prompt dialogs. */
export class JavaScriptDialogsPage extends BasePage {
  protected readonly path = '/js-dialogs';
  readonly response: Locator;

  constructor(page: Page) {
    super(page);
    this.response = page.locator('#dialog-response');
  }

  async acceptAlert(): Promise<string> {
    return this.triggerDialog('Js Alert');
  }

  async acceptConfirm(): Promise<string> {
    return this.triggerDialog('Js Confirm');
  }

  async enterPrompt(value: string): Promise<string> {
    return this.triggerDialog('Js Prompt', value);
  }

  private async triggerDialog(
    buttonName: string,
    promptValue?: string,
  ): Promise<string> {
    const message = new Promise<string>(resolve => {
      // Register before clicking to reliably capture the dialog raised by the action.
      this.page.once('dialog', async dialog => {
        const dialogType = dialog.type();
        if (promptValue === undefined) {
          await dialog.accept();
        } else {
          await dialog.accept(promptValue);
        }
        resolve(dialogType);
      });
    });
    await this.page.getByRole('button', { name: buttonName }).click();
    return message;
  }
}

/** Page object for handling the page's custom right-click context menu. */
export class ContextMenuPage extends BasePage {
  protected readonly path = '/context-menu';
  readonly contextArea: Locator;

  constructor(page: Page) {
    super(page);
    this.contextArea = page.locator('#hot-spot');
  }

  async rightClick(): Promise<string> {
    const message = new Promise<string>(resolve => {
      this.page.once('dialog', async dialog => {
        const dialogMessage = dialog.message();
        await dialog.accept();
        resolve(dialogMessage);
      });
    });
    await this.contextArea.click({ button: 'right' });
    return message;
  }

  async clickNormally(): Promise<void> {
    await this.contextArea.click();
  }
}

/** Page object for adding and removing elements dynamically. */
export class AddRemoveElementsPage extends BasePage {
  protected readonly path = '/add-remove-elements';
  readonly addButton: Locator;
  readonly deleteButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.getByRole('button', { name: 'Add Element' });
    this.deleteButtons = page.getByRole('button', { name: 'Delete' });
  }

  async add(count = 1): Promise<void> {
    for (let index = 0; index < count; index++) {
      await this.addButton.click();
    }
  }

  async deleteFirst(): Promise<void> {
    await this.deleteButtons.first().click();
  }
}

/** Page object for triggering and dismissing transient notification messages. */
export class NotificationPage extends BasePage {
  protected readonly path = '/notification-message-rendered';
  readonly triggerLink: Locator;
  readonly message: Locator;
  readonly closeButton: Locator;

  constructor(page: Page) {
    super(page);
    this.triggerLink = page.getByRole('link', { name: 'Click here' });
    this.message = page.locator('#flash');
    this.closeButton = page.locator('.close');
  }

  async trigger(): Promise<void> {
    await this.triggerLink.click();
  }

  async closeIfAvailable(): Promise<void> {
    if (await this.closeButton.count() > 0) {
      await this.closeButton.click();
    }
  }
}

/** Page object for reading content that may change between page loads. */
export class DynamicContentPage extends BasePage {
  protected readonly path = '/dynamic-content';
  readonly content: Locator;

  constructor(page: Page) {
    super(page);
    this.content = page.locator('#content');
  }
}

/** Page object for asynchronous checkbox and input enable/disable controls. */
export class DynamicControlsPage extends BasePage {
  protected readonly path = '/dynamic-controls';
  readonly message: Locator;
  readonly checkbox: Locator;
  readonly textInput: Locator;
  readonly removeButton: Locator;
  readonly addButton: Locator;
  readonly enableButton: Locator;
  readonly disableButton: Locator;

  constructor(page: Page) {
    super(page);
    this.message = page.locator('#message');
    this.checkbox = page.locator('input[type="checkbox"]');
    this.textInput = page.locator('input[type="text"]');
    this.removeButton = page.getByRole('button', { name: 'Remove' });
    this.addButton = page.getByRole('button', { name: 'Add' });
    this.enableButton = page.getByRole('button', { name: 'Enable' });
    this.disableButton = page.getByRole('button', { name: 'Disable' });
  }

  async removeCheckbox(): Promise<void> {
    await this.removeButton.click();
  }

  async addCheckbox(): Promise<void> {
    await this.addButton.click();
  }

  async enableInput(): Promise<void> {
    await this.enableButton.click();
  }

  async disableInput(): Promise<void> {
    await this.disableButton.click();
  }
}

/** Page object for starting the page's delayed loading examples. */
export class DynamicLoadingPage extends BasePage {
  protected readonly path = '/dynamic-loading';
  readonly finish: Locator;
  readonly startButton: Locator;

  constructor(page: Page) {
    super(page);
    this.finish = page.locator('#finish');
    this.startButton = page.getByRole('button', { name: 'Start' });
  }

  async openExample(example: 'Example 1' | 'Example 2'): Promise<void> {
    await this.page.getByText(example).click();
  }

  async start(): Promise<void> {
    await this.startButton.click();
  }
}

/** Page object for interacting with the changing controls and table. */
export class ChallengingDomPage extends BasePage {
  protected readonly path = '/challenging-dom';
  readonly table: Locator;
  readonly firstActionButton: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator('table');
    this.firstActionButton = page.locator('.button').first();
  }

  async clickFirstActionButton(): Promise<void> {
    await this.firstActionButton.click();
  }

  async editFirstRow(): Promise<void> {
    await this.page.locator('tbody tr').first().getByRole('link', { name: 'edit' }).click();
  }
}

/** Page object for locating and scrolling through large-page tables. */
export class LargeDomPage extends BasePage {
  protected readonly path = '/large';
  readonly table: Locator;
  readonly firstRow: Locator;
  readonly lastTable: Locator;

  constructor(page: Page) {
    super(page);
    this.table = page.locator('table');
    this.firstRow = page.locator('table tbody tr').first();
    this.lastTable = page.locator('table').last();
  }

  async scrollTableIntoView(): Promise<void> {
    await this.table.evaluate(element => element.scrollIntoView());
  }

  async scrollLastTableIntoView(): Promise<void> {
    await this.lastTable.scrollIntoViewIfNeeded();
  }
}

/** Page object for accessing content inside the page's shadow DOM. */
export class ShadowDomPage extends BasePage {
  protected readonly path = '/shadowdom';
  readonly shadowHost: Locator;

  constructor(page: Page) {
    super(page);
    this.shadowHost = page.locator('#shadow-host');
  }
}

/** Page object for the page used to check text for typographical changes. */
export class TyposPage extends BasePage {
  protected readonly path = '/typos';
}

/** Page object for the page that displays the browser's public IP address. */
export class MyIpPage extends BasePage {
  protected readonly path = '/my-ip';
}

/** Page object for checking whether images loaded and reading their alt text. */
export class BrokenImagesPage extends BasePage {
  protected readonly path = '/broken-images';
  readonly images: Locator;

  constructor(page: Page) {
    super(page);
    this.images = page.locator('img');
  }

  async imageLoaded(index: number): Promise<boolean> {
    return this.images.nth(index).evaluate((image: HTMLImageElement) => {
      // A completed image with no natural width failed to load successfully.
      return image.complete && image.naturalWidth > 0;
    });
  }

  async imageAlt(index: number): Promise<string | null> {
    return this.images.nth(index).getAttribute('alt');
  }
}

/** Page object for incrementally loading content by scrolling. */
export class InfiniteScrollPage extends BasePage {
  protected readonly path = '/infinite-scroll';

  async scrollDown(distance: number): Promise<void> {
    await this.scrollBy(distance);
  }
}

/** Page object for swapping the two draggable content columns. */
export class DragAndDropPage extends BasePage {
  protected readonly path = '/drag-and-drop';
  readonly columnA: Locator;
  readonly columnB: Locator;

  constructor(page: Page) {
    super(page);
    this.columnA = page.locator('#column-a');
    this.columnB = page.locator('#column-b');
  }

  async drag(source: 'a' | 'b', target: 'a' | 'b'): Promise<void> {
    const sourceColumn = source === 'a' ? this.columnA : this.columnB;
    const targetColumn = target === 'a' ? this.columnA : this.columnB;
    await sourceColumn.dragTo(targetColumn);
  }
}

/** Page object for dragging a circle into or away from its drop target. */
export class DragAndDropCirclesPage extends BasePage {
  protected readonly path = '/drag-and-drop-circles';
  readonly circle: Locator;
  readonly target: Locator;

  constructor(page: Page) {
    super(page);
    this.circle = page.locator('.draggable').first();
    this.target = page.locator('.dropzone');
  }

  async dragCircleToTarget(): Promise<void> {
    await this.circle.dragTo(this.target);
  }

  async dragCircleAway(): Promise<void> {
    const box = await this.circle.boundingBox();
    if (!box) {
      throw new Error('Cannot drag circle because it has no bounding box');
    }
    // Use mouse events to move beyond the target instead of dropping on it.
    await this.page.mouse.move(box.x + 10, box.y + 10);
    await this.page.mouse.down();
    await this.page.mouse.move(box.x + 300, box.y + 300);
    await this.page.mouse.up();
  }
}

/** Page object for recording requests made while the slow page loads. */
export class SlowPage extends BasePage {
  protected readonly path = '/slow';

  async captureRequests(): Promise<string[]> {
    const requests: string[] = [];
    this.page.on('request', request => requests.push(request.url()));
    await this.open();
    await this.waitForNetworkIdle();
    return requests;
  }
}

/** Page object for browser-side JavaScript values and reload requests. */
export class JavaScriptHomePage extends BasePage {
  protected readonly path = '/';

  async currentYear(): Promise<number> {
    return this.page.evaluate(() => new Date().getFullYear());
  }

  async reloadAndCaptureRequest(): Promise<boolean> {
    const request = new Promise<void>(resolve => {
      this.page.once('request', () => resolve());
    });
    await this.reload();
    await request;
    return true;
  }
}

/** Page object for capturing uncaught browser-side JavaScript errors. */
export class JavaScriptErrorPage extends BasePage {
  protected readonly path = '/javascript-error';
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading');
  }

  async openAndCaptureErrors(): Promise<string[]> {
    const errors: string[] = [];
    this.page.on('pageerror', error => errors.push(error.message));
    await this.open();
    return errors;
  }
}

/** Page object for reading the generated random-number result. */
export class RandomNumberPage extends BasePage {
  protected readonly path = '/random-number';
  readonly result: Locator;

  constructor(page: Page) {
    super(page);
    this.result = page.locator('#result');
  }
}

/** Page object for triggering the page's intentionally unreliable action. */
export class FlakyPage extends BasePage {
  protected readonly path = '/flaky';
  readonly button: Locator;

  constructor(page: Page) {
    super(page);
    this.button = page.getByRole('button');
  }

  async clickButton(): Promise<void> {
    await this.button.click();
  }
}
