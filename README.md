# Playwright + TypeScript en Windows

Este proyecto ya quedó preparado para trabajar con `Node.js`, `Git`, `Playwright` y `TypeScript` en Windows usando PowerShell.

## 1. Verificar instalaciones base

Abre PowerShell y ejecuta:

```powershell
node --version
git --version
npm.cmd --version
```

En esta máquina ya quedaron detectadas estas versiones:

- `Node.js v24.13.0`
- `Git 2.53.0.windows.1`
- `npm 11.6.2`

Nota: en PowerShell puede fallar `npm` por la política de ejecución de scripts. Si eso pasa, usa `npm.cmd` y `npx.cmd`.

## 2. Crear la carpeta del proyecto

```powershell
mkdir E:\playwright
cd E:\playwright
```

## 3. Inicializar el proyecto de Node.js

```powershell
npm.cmd init -y
```

Eso crea el archivo `package.json`.

## 4. Instalar Playwright y TypeScript

```powershell
npm.cmd install -D @playwright/test typescript @types/node
```

## 5. Descargar los navegadores de Playwright

```powershell
npx.cmd playwright install
```

Este paso descarga Chromium, Firefox y WebKit para poder correr las pruebas.

## 6. Inicializar Git en el proyecto

```powershell
git init
```

## 7. Archivos recomendados

### `package.json`

Scripts útiles:

```json
{
  "scripts": {
    "test": "playwright test",
    "test:headed": "playwright test --headed",
    "test:ui": "playwright test --ui",
    "report": "playwright show-report",
    "codegen": "playwright codegen"
  }
}
```

### `tsconfig.json`

Configura TypeScript para las pruebas.

### `playwright.config.ts`

Configura:

- carpeta de pruebas `tests`
- reportes HTML
- reintentos en CI
- navegadores Chromium, Firefox y WebKit

## 8. Crear una prueba de ejemplo

Crea el archivo `tests/example.spec.ts`:

```ts
import { test, expect } from '@playwright/test';

test('la pagina principal de Playwright muestra el titulo', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Playwright/);
});
```

## 9. Ejecutar las pruebas

Modo normal:

```powershell
npx.cmd playwright test
```

Con navegador visible:

```powershell
npx.cmd playwright test --headed
```

Modo interfaz visual:

```powershell
npx.cmd playwright test --ui
```

Abrir el reporte HTML:

```powershell
npx.cmd playwright show-report
```

## 10. Generar pruebas grabando acciones

```powershell
npx.cmd playwright codegen https://example.com
```

Esto abre un navegador y va generando código mientras haces clics.

## 11. Estructura final recomendada

```text
E:\playwright
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
|-- README.md
|-- tsconfig.json
`-- tests
    `-- example.spec.ts
```

## 12. Problema común en PowerShell

Si PowerShell bloquea `npm` o `npx`, usa estas versiones:

```powershell
npm.cmd install
npx.cmd playwright test
```

## 13. Estado actual de esta carpeta

En esta carpeta ya quedó hecho lo siguiente:

- `Node.js` verificado
- `Git` verificado
- proyecto Node inicializado
- `Playwright` instalado
- `TypeScript` instalado
- navegadores de Playwright descargados
- repositorio Git inicializado
- configuración base creada
- prueba de ejemplo creada

## 14. Comandos que más vas a usar

```powershell
npx.cmd playwright test
npx.cmd playwright test --headed
npx.cmd playwright test --ui
npx.cmd playwright show-report
npx.cmd playwright codegen https://example.com
```
