# Kopipol — E2E Tests

End-to-end tests written in [Playwright](https://playwright.dev/) for the Kopipol application.

---

## Requirements

- Node.js >= 18
- npm 

---

## Installation
```bash
npm install
npx playwright install
```

---

## Environment Variables

Copy the `.env.example` file and fill in the values:
```bash
cp .env.example .env
```

| Variable           | Required | Default              | Description                                           |
|--------------------|----------|----------------------|-------------------------------------------------------|
| `BASE_URL`         | ✅ yes   | `http://localhost`   | Base URL of the application                           |
| `MANAGER_EMAIL`    | ✅ yes   | —                    | Email of the manager account used in tests            |
| `MANAGER_PASSWORD` | ✅ yes   | —                    | 🔒 Password of the manager account used in tests     |

### `.env.example`
```bash
BASE_URL=http://localhost
MANAGER_EMAIL=your-manager@example.com
MANAGER_PASSWORD=
```

> ⚠️ Never commit your `.env` file. Make sure it is listed in `.gitignore`.

---

## Running Tests
```bash
# Run all tests
npx playwright test

# Run a specific file
npx playwright test tests/login.spec.ts

# Run with UI Mode
npx playwright test --ui

# Run in debug mode
npx playwright test --debug

# Run on a specific browser
npx playwright test --project=chromium
```

---

## Reports
```bash
# Open the last HTML report
npx playwright show-report
```

---

## Project Structure
```
├── tests/                  # Test files
├── pages/                  # Page Object Models
├── fixtures/               # Custom fixtures
├── playwright.config.ts    # Playwright configuration
├── .env                    # Local environment variables (git-ignored)
└── .env.example            # Example environment variables (committed)
```
