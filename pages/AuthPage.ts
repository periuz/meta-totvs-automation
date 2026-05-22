import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { auth as authSel } from './selectors/auth.selectors';

export class AuthPage extends BasePage {
  selectors = authSel;

  constructor(page: Page) {
    super(page);
  }

  async goto() {
    await super.goto('/login');
    await this.page.getByRole('heading', { name: this.selectors.headings.signup }).waitFor({ state: 'visible' });
  }

  async register(name: string, email: string, password: string) {
    const signupForm = this.page.locator('form').filter({ has: this.page.getByRole('button', { name: this.selectors.signup.submit }) });

    await signupForm.getByPlaceholder(this.selectors.signup.namePlaceholder).fill(name);
    await signupForm.getByPlaceholder(this.selectors.signup.emailPlaceholder).fill(email);

    await Promise.all([
      this.page.waitForURL(/\/signup/),
      this.page.getByRole('button', { name: this.selectors.signup.submit }).click(),
    ]);

    await this.page.getByRole('heading', { name: this.selectors.headings.accountInfo }).waitFor({ state: 'visible' });

    await this.page.getByLabel(this.selectors.accountInfo.titleMr).check();
    await this.page.locator(this.selectors.accountInfo.password).fill(password);
    await this.page.locator(this.selectors.accountInfo.days).selectOption({ label: '10' });
    await this.page.locator(this.selectors.accountInfo.months).selectOption({ label: 'May' });
    await this.page.locator(this.selectors.accountInfo.years).selectOption({ label: '1990' });

    await this.page.locator(this.selectors.accountInfo.firstName).fill(name.split(' ')[0] || 'Test');
    await this.page.locator(this.selectors.accountInfo.lastName).fill(name.split(' ').slice(1).join(' ') || 'User');
    await this.page.locator(this.selectors.accountInfo.company).fill('QA Lab');
    await this.page.locator(this.selectors.accountInfo.address1).fill('123 Test Street');
    await this.page.locator(this.selectors.accountInfo.address2).fill('Suite 1');
    await this.page.locator(this.selectors.accountInfo.country).selectOption({ label: 'United States' });
    await this.page.locator(this.selectors.accountInfo.state).fill('CA');
    await this.page.locator(this.selectors.accountInfo.city).fill('San Francisco');
    await this.page.locator(this.selectors.accountInfo.zipcode).fill('94105');
    await this.page.locator(this.selectors.accountInfo.mobileNumber).fill('5551234567');

    await Promise.all([
      this.page.waitForURL(/\/account_created/),
      this.page.getByRole('button', { name: this.selectors.accountInfo.createAccount }).click(),
    ]);

    await this.page.getByRole('heading', { name: this.selectors.headings.accountCreated }).waitFor({ state: 'visible' });
    await this.page.getByText(/Your new account has been successfully created!/i).waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForURL(/\/$/),
      this.page.getByRole('link', { name: this.selectors.accountInfo.continue }).click(),
    ]);
    await this.page.getByRole('link', { name: this.selectors.login.logout }).waitFor({ state: 'visible' });
  }

  async login(email: string, password: string) {
    const loginForm = this.page.locator('form').filter({ has: this.page.getByRole('button', { name: this.selectors.login.submit }) });

    await loginForm.getByPlaceholder(this.selectors.login.emailPlaceholder).fill(email);
    await loginForm.getByPlaceholder(this.selectors.login.passwordPlaceholder).fill(password);
    await Promise.all([
      this.page.waitForURL(/\/(?:account|index)/),
      this.page.getByRole('button', { name: this.selectors.login.submit }).click(),
    ]);
  }

  async expectAuthenticated(name: string) {
    await this.page.getByText(`Logged in as ${name}`, { exact: false }).waitFor({ state: 'visible' });
    await this.page.getByRole('link', { name: this.selectors.login.logout }).waitFor({ state: 'visible' });
  }
}
