# Playwright E2E Test Suite — The Internet

![Playwright](https://img.shields.io/badge/Playwright-1.x-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-CI%2FCD-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![Status](https://img.shields.io/badge/Tests-30%20passing-brightgreen?style=for-the-badge)

Framework de automatización de pruebas E2E con Playwright + JavaScript.
Implementa Page Object Model (POM) y ejecuta los mismos tests en paralelo
sobre Chromium, Firefox y WebKit. Cubre flujos de login, drag & drop,
alertas JavaScript y carga de archivos sobre The Internet demo app.

---

## Tech stack

| Tool | Purpose |
|---|---|
| Playwright | E2E test framework |
| JavaScript ES6+ | Programming language |
| Page Object Model | Test architecture pattern |
| dotenv | Environment variables management |
| GitHub Actions | CI/CD pipeline |

---

## Project structure
playwright-the-internet/
├── tests/
│   ├── login.spec.js
│   ├── dragdrop.spec.js
│   ├── alerts.spec.js
│   └── upload.spec.js
├── pages/
│   ├── LoginPage.js
│   ├── DragDropPage.js
│   ├── AlertsPage.js
│   └── UploadPage.js
├── utils/
│   └── helpers.js
├── test-data/
│   ├── users.js
│   └── test-file.txt
├── .env
└── playwright.config.js

---

## Test coverage

| Suite | Tests | Browsers |
|---|---|---|
| Login | 4 | Chromium, Firefox, WebKit |
| Drag and Drop | 1 | Chromium, Firefox, WebKit |
| JavaScript Alerts | 4 | Chromium, Firefox, WebKit |
| File Upload | 1 | Chromium, Firefox, WebKit |
| **Total** | **30** | **3 browsers** |

---

## Getting started

### Prerequisites
- Node.js 18+
- Git

### Installation
```bash
# Clone the repository
git clone https://github.com/CarobethPaez/playwright-the-internet.git
cd playwright-the-internet

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Run tests
```bash
# Run full suite on all browsers
npx playwright test

# Run on a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run a specific test file
npx playwright test tests/login.spec.js

# Run in headed mode (visible browser)
npx playwright test --headed

# View HTML report
npx playwright show-report
```

---

## Key design decisions

**True cross-browser testing** — the same test suite runs against Chromium,
Firefox and WebKit in parallel, catching browser-specific issues automatically.

**Auto-wait built in** — Playwright waits for elements to be ready before
interacting with them, eliminating the need for manual waits in most cases.

**Page Object Model** — each page has its own class with locators and actions,
keeping tests clean and maintainable.

**JavaScript evaluation for complex interactions** — drag & drop is handled
via `page.evaluate()` to dispatch native DOM events, ensuring consistent
behavior across all three browsers.

---

## CI/CD

Every push to `main` triggers the GitHub Actions workflow which:

1. Installs dependencies and Playwright browsers
2. Runs the full test suite across all browsers in parallel
3. Uploads the HTML report as an artifact

---

## Application under test

**The Internet** — [the-internet.herokuapp.com](https://the-internet.herokuapp.com)
A collection of common web UI challenges built specifically for
practicing test automation, maintained by Dave Haeffner.