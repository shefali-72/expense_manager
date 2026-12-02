# SpendFlow — Expense Manager

A cross-platform **Expense Manager** mobile application built with **Expo (SDK 58)**, **React Native**, **TypeScript**, and **Expo Router**, structured around the **MVVM (Model–View–ViewModel)** architecture.

---

## Architecture Overview (MVVM)

The codebase separates routing, UI rendering, presentation logic, data services, and domain models so each layer stays focused and testable:

```text
src/
├── app/                          # Expo Router entry points & navigators (thin route wrappers)
│   ├── _layout.tsx               # Root Stack navigator, SafeAreaProvider, StatusBar
│   ├── index.tsx                 # Welcome route (/)
│   └── dashboard.tsx             # Starter Expense Dashboard route (/dashboard)
│
├── models/                       # Model — domain entities, interfaces & types
│   ├── expense.model.ts          # ExpenseItem, ExpenseSummary, CurrencyCode, Category types
│   ├── wallet.model.ts           # WalletAccount model
│   ├── onboarding.model.ts       # WelcomeFeatureSlide, CurrencyOption, OnboardingPreferences
│   └── index.ts
│
├── services/                     # Data Layer — repositories & app services
│   ├── expense.repository.ts     # IExpenseRepository + InMemoryExpenseRepository
│   ├── onboarding.service.ts     # Welcome slides, currency options & onboarding preferences
│   └── index.ts
│
├── viewmodels/                   # ViewModel — custom hooks holding UI state & commands
│   ├── useWelcomeViewModel.ts    # Carousel state, currency switching & CTA navigation
│   ├── useDashboardViewModel.ts  # Fetches summary & transactions, formats display state
│   └── index.ts
│
├── views/                        # View — pure UI components bound to ViewModels
│   ├── welcome/
│   │   ├── WelcomeView.tsx
│   │   └── components/
│   │       ├── WelcomeHeroCard.tsx
│   │       └── WelcomeSlideList.tsx
│   ├── dashboard/
│   │   └── DashboardView.tsx
│   └── index.ts
│
├── components/                   # Shared reusable UI components
│   ├── PrimaryButton.tsx
│   ├── ScreenContainer.tsx
│   └── index.ts
│
├── theme/                        # Design tokens with automatic light/dark mode support
│   ├── colors.ts
│   ├── spacing.ts
│   ├── typography.ts
│   └── index.ts
│
└── utils/                        # Pure helper utilities
    ├── formatters.ts             # Currency and short-date formatters
    └── index.ts
```

### Layer Responsibilities

1. **Routes (`src/app/`)**: Thin Expo Router screens that instantiate a ViewModel hook and pass it to the matching View.
2. **Views (`src/views/` & `src/components/`)**: Declarative UI only—no direct repository or business logic calls.
3. **ViewModels (`src/viewmodels/`)**: Encapsulate screen state, derived display formatting, and user action handlers, delegating data work to `src/services/`.
4. **Services (`src/services/`)**: Own data fetching, storage access, and domain operations behind clean interfaces (e.g., `IExpenseRepository`).
5. **Models (`src/models/`)**: Define strict TypeScript types shared across all layers.

---

## Implemented Screens

- **Welcome Screen (`src/app/index.tsx` → `WelcomeView`)**:
  - Brand header with **Skip** action.
  - Interactive **Monthly Snapshot** hero card with live currency switching (`USD`, `INR`, `EUR`, `GBP`).
  - 3-slide paged feature carousel with pagination indicators.
  - **Continue / Get Started** CTA routing to the Expense Dashboard.
- **Expense Dashboard (`src/app/dashboard.tsx` → `DashboardView`)**:
  - Starter screen wired to `useDashboardViewModel` and `expenseRepository`, displaying balance, income/expense totals, and sample transactions in the selected currency.

---

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npx expo start
   ```

   From the Expo CLI output, launch the app on an Android emulator, iOS simulator, web browser, or Expo Go.

---

## Useful Commands

```bash
npx tsc --noEmit    # TypeScript typecheck
npx expo lint       # Run ESLint (installs eslint & eslint-config-expo on first run)
npx expo start      # Start Metro dev server
```

---

## Adding a New Feature (MVVM Checklist)

1. Add or update domain types in `src/models/`.
2. Add data operations to an existing service/repository or create a new one in `src/services/`.
3. Create a ViewModel hook in `src/viewmodels/` that formats data and exposes actions.
4. Build the pure UI in `src/views/` (and shared pieces in `src/components/`).
5. Register the route file in `src/app/` and connect the ViewModel to the View.
