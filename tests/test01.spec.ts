import { test } from '@playwright/test';
import { CreateMonsterPage, type MonsterFormData } from '../pages/CreateMonsterPage';

const validMonster: MonsterFormData = {
  name: 'QA Monster',
  hp: '80',
  attack: '70',
  defense: '60',
  speed: '90',
};

test.describe('Create monster', () => {
  test('muestra el formulario principal', async ({ page }) => {
    const createMonsterPage = new CreateMonsterPage(page);

    await createMonsterPage.goto();
    await createMonsterPage.expectLoaded();
    await createMonsterPage.expectNoCreatedMonsters();
  });

  test('muestra alerta cuando faltan campos requeridos', async ({ page }) => {
    const createMonsterPage = new CreateMonsterPage(page);

    await createMonsterPage.goto();
    await createMonsterPage.createMonsterButton.click();
    await createMonsterPage.expectRequiredFieldsAlert();
  });

  test('muestra alerta cuando un stat esta fuera del rango permitido', async ({ page }) => {
    const createMonsterPage = new CreateMonsterPage(page);

    await createMonsterPage.goto();
    await createMonsterPage.nameInput.fill('Invalid Monster');
    await createMonsterPage.hpInput.fill('101');
    await createMonsterPage.expectInvalidNumberAlert();
  });

  test('crea un monstruo con datos validos', async ({ page }) => {
    const createMonsterPage = new CreateMonsterPage(page);

    await createMonsterPage.goto();
    await createMonsterPage.createMonster(validMonster);
    await createMonsterPage.expectMonsterCreated(validMonster.name);
  });

  test('elimina un monstruo creado', async ({ page }) => {
    const createMonsterPage = new CreateMonsterPage(page);

    await createMonsterPage.goto();
    await createMonsterPage.createMonster(validMonster);
    await createMonsterPage.expectMonsterCreated(validMonster.name);
    await createMonsterPage.deleteFirstMonster();
    await createMonsterPage.expectNoCreatedMonsters();
  });
});
