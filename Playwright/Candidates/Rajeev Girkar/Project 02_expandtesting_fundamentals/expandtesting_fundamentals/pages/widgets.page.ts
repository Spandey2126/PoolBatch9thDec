import type { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

/** Page object for searching and selecting autocomplete suggestions. */
export class AutocompletePage extends BasePage {
  protected readonly path = '/autocomplete';
  readonly input: Locator;
  readonly suggestions: Locator;

  constructor(page: Page) {
    super(page);
    this.input = page.locator('input');
    this.suggestions = page.locator('.ui-menu-item');
  }

  async search(value: string): Promise<void> {
    await this.input.fill(value);
  }

  async chooseSuggestion(): Promise<void> {
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }
}

/** Page object for setting and reading a horizontal range slider. */
export class HorizontalSliderPage extends BasePage {
  protected readonly path = '/horizontal-slider';
  readonly slider: Locator;
  readonly value: Locator;

  constructor(page: Page) {
    super(page);
    this.slider = page.locator('input[type="range"]');
    this.value = page.locator('#range');
  }

  async setValue(value: string): Promise<void> {
    await this.slider.fill(value);
  }
}

/** Page object for displaying hover-triggered tooltips. */
export class TooltipsPage extends BasePage {
  protected readonly path = '/tooltips';
  readonly target: Locator;
  readonly tooltip: Locator;

  constructor(page: Page) {
    super(page);
    this.target = page.locator('[data-bs-toggle="tooltip"]').first();
    this.tooltip = page.locator('.tooltip');
  }

  async showTooltip(): Promise<void> {
    await this.target.hover();
  }

  async moveAway(): Promise<void> {
    await this.body.hover();
  }
}

/** Page object for selecting radio options and testing keyboard navigation. */
export class RadioButtonsPage extends BasePage {
  protected readonly path = '/radio-buttons';
  readonly firstRadio: Locator;
  readonly selectedRadio: Locator;
  readonly disabledRadio: Locator;

  constructor(page: Page) {
    super(page);
    this.firstRadio = page.locator('input[type="radio"]').first();
    this.selectedRadio = page.locator('input[type="radio"]:checked');
    this.disabledRadio = page.locator('input[type="radio"]:disabled');
  }

  async selectFirst(): Promise<void> {
    await this.firstRadio.check();
  }

  async navigateWithKeyboard(): Promise<void> {
    await this.page.keyboard.press('Tab');
    await this.page.keyboard.press('ArrowDown');
  }
}

/** Page object for selecting checkbox options. */
export class CheckboxesPage extends BasePage {
  protected readonly path = '/checkboxes';
  readonly checkboxes: Locator;
  readonly firstCheckbox: Locator;
  readonly secondCheckbox: Locator;

  constructor(page: Page) {
    super(page);
    this.checkboxes = page.locator('input[type="checkbox"]');
    this.firstCheckbox = this.checkboxes.nth(0);
    this.secondCheckbox = this.checkboxes.nth(1);
  }

  async selectFirst(): Promise<void> {
    await this.firstCheckbox.check();
  }

  async selectSecond(): Promise<void> {
    await this.secondCheckbox.check();
  }
}

/** Page object for selecting dropdown options by value or keyboard. */
export class DropdownPage extends BasePage {
  protected readonly path = '/dropdown';
  readonly dropdown: Locator;

  constructor(page: Page) {
    super(page);
    this.dropdown = page.locator('#dropdown');
  }

  async selectOption(value: string): Promise<void> {
    await this.dropdown.selectOption(value);
  }

  async selectWithKeyboard(): Promise<void> {
    await this.dropdown.focus();
    await this.page.keyboard.press('ArrowDown');
    await this.page.keyboard.press('Enter');
  }

  async selectedValue(): Promise<string> {
    return this.dropdown.inputValue();
  }
}

/** Page object for navigating the nested jQuery UI menu. */
export class JQueryMenuPage extends BasePage {
  protected readonly path = '/jquery-ui-menu';
  readonly menu: Locator;
  readonly enabled: Locator;
  readonly downloads: Locator;
  readonly pdf: Locator;
  readonly disabled: Locator;

  constructor(page: Page) {
    super(page);
    this.menu = page.locator('#menu');
    this.enabled = page.getByText('Enabled');
    this.downloads = page.getByText('Downloads');
    this.pdf = page.getByText('PDF');
    this.disabled = page.getByText('Disabled');
  }

  async hoverEnabled(): Promise<void> {
    await this.enabled.hover();
  }

  async hoverDownloads(): Promise<void> {
    await this.downloads.hover();
  }
}
