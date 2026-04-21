import { expect, type Locator, type Page } from '@playwright/test';

export type MonsterFormData = {
  name: string;
  hp: string;
  attack: string;
  defense: string;
  speed: string;
};

export class CreateMonsterPage {
  readonly page: Page;
  readonly title: Locator;
  readonly imageListTitle: Locator;
  readonly firstMonsterImageOption: Locator;
  readonly nameInput: Locator;
  readonly hpInput: Locator;
  readonly attackInput: Locator;
  readonly defenseInput: Locator;
  readonly speedInput: Locator;
  readonly createMonsterButton: Locator;
  readonly alert: Locator;
  readonly createdMonstersTitle: Locator;
  readonly monsterCards: Locator;
  readonly cardMonsterName: Locator;
  readonly deleteButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('app-name');
    this.imageListTitle = page.getByTestId('monster-list-title');
    this.firstMonsterImageOption = page.getByTestId('monster-1');
    this.nameInput = page.getByTestId('monster-name').locator('input');
    this.hpInput = page.getByTestId('hp-value').locator('input');
    this.attackInput = page.getByTestId('attack-value').locator('input');
    this.defenseInput = page.getByTestId('defense-value').locator('input');
    this.speedInput = page.getByTestId('speed-value').locator('input');
    this.createMonsterButton = page.getByTestId('btn-create-monster');
    this.alert = page.getByTestId('alert-required-fields');
    this.createdMonstersTitle = page.getByTestId('dynamic-title');
    this.monsterCards = page.getByTestId('monster-card');
    this.cardMonsterName = page.getByTestId('card-monster-name');
    this.deleteButton = page.getByTestId('btn-delete').first();
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectLoaded() {
    await expect(this.page).toHaveTitle('Create your monster');
    await expect(this.title).toHaveText('Create your monster');
    await expect(this.imageListTitle).toHaveText("Select your monster's image");
    await expect(this.nameInput).toBeVisible();
    await expect(this.hpInput).toBeVisible();
    await expect(this.attackInput).toBeVisible();
    await expect(this.defenseInput).toBeVisible();
    await expect(this.speedInput).toBeVisible();
    await expect(this.createMonsterButton).toBeVisible();
  }

  async selectFirstMonsterImage() {
    await this.firstMonsterImageOption.click();
  }

  async fillMonsterForm(monster: MonsterFormData) {
    await this.nameInput.fill(monster.name);
    await this.hpInput.fill(monster.hp);
    await this.attackInput.fill(monster.attack);
    await this.defenseInput.fill(monster.defense);
    await this.speedInput.fill(monster.speed);
  }

  async createMonster(monster: MonsterFormData) {
    await this.selectFirstMonsterImage();
    await this.fillMonsterForm(monster);
    await this.createMonsterButton.click();
  }

  async expectRequiredFieldsAlert() {
    await expect(this.alert).toHaveText('All fields are required');
  }

  async expectInvalidNumberAlert() {
    await expect(this.alert).toHaveText('Please enter a valid number');
    await expect(this.createMonsterButton).toBeDisabled();
  }

  async expectMonsterCreated(name: string) {
    await expect(this.createdMonstersTitle).toHaveText('Your Monsters');
    await expect(this.monsterCards.filter({ hasText: name })).toBeVisible();
    await expect(this.cardMonsterName.filter({ hasText: name })).toBeVisible();
  }

  async deleteFirstMonster() {
    await this.deleteButton.click();
  }

  async expectNoCreatedMonsters() {
    await expect(this.createdMonstersTitle).toHaveText('There are no monsters');
    await expect(this.monsterCards).toHaveCount(0);
  }
}
