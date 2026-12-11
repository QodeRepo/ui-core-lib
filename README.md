# My Design System

A reusable component library built with **React**, **TypeScript**, **MUI (Material UI)**, and **Vite**. Components are documented and previewed using **Storybook**.

---

## Application themes

Set `data-qaiss-theme` on the document element and enable
`<MyThemeProvider defaultMode="dark" applicationTheme>`. Import exactly one
stylesheet at the app root. The two dark presets are `@qoderepo/my-design-system/modern.css`
and `@qoderepo/my-design-system/application.css` (Classic).

`src/components/Theme/application.css` owns the shared roles, typography,
spacing, radii, elevation and responsive layout rules. `modern.css` overrides
the preset values. Changes propagate through the application tokens, MUI
provider, CSS consumers and portal content. `FilterBar` arranges labeled
controls and `TranscriptRow` gives arbitrary speaker names and messages their
own lines. Apply `qr-page` once at the page shell.

Use the existing 8 px MUI spacing base for page composition, with half steps
for a 4 px rhythm. Use body, caption, label and heading variants. Select a
control size or density at the call site and keep reusable internal spacing,
radii, foregrounds, and interaction states in the primitive. For a primary
action use `<Button variant="contained" color="primary" label="Continue" />`.
Both Input and Select accept primary and secondary color variants. Form labels,
focus, error and disabled states follow the active preset. The visible Select label
names the combobox and its menu for both inside and outside label placement.
With an outside label, an explicit trigger name such as
`selectProps={{ inputProps: { "aria-label": "Billing status" } }}` names the
combobox. The menu uses its explicit list label when supplied and otherwise
retains the visible label.

## 📦 Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| MUI (Material UI) | Base component library |
| Vite | Build tool & dev server |
| Storybook | Component documentation & playground |
| Vitest + Playwright | Unit & browser testing |

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) 26.15.0 and npm 12.2.3 for development and releases. Run `npm install --global npm@12.2.3` after selecting Node 26.15.0.
- Applications provide React, React DOM, MUI and Emotion through the package's peer dependencies.

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd my-design-system

# Install dependencies
npm ci
```

---

## 🖥️ Running the Project

### Development Server

Starts the Vite dev server for the main app at `http://localhost:5173`:

```bash
npm run dev
```

### Storybook

Launches the Storybook component explorer at `http://localhost:6006`:

```bash
npm run storybook
```

> Use Storybook to browse, interact with, and test all components in isolation.

---

## 🏗️ Building

### Build the App

```bash
npm run build
```

### Build Storybook (Static)

Generates a static Storybook site to the `storybook-static/` folder:

```bash
npm run build-storybook
```

### Preview the Production Build

```bash
npm run preview
```

---

## Checks before a package release

```bash
npm ci --strict-peer-deps --engine-strict
npm exec -- tsc --version
npm run lint
npm run stylelint
npm run build
npm run build-storybook
npx playwright install chromium --only-shell
npx vitest run --project storybook
npm audit
npm audit --omit=dev
npm pack
```

Install the resulting archive in a clean consumer. Verify that the public
components typecheck and that each preset CSS import builds. Exercise the
shared controls in both presets at 375, 768 and 1440 CSS px, including a
portaled menu or dialog. Check the published version the same way before
updating a consuming application.

The build typechecks with TypeScript 7. The development alias
`@qoderepo/typescript-compiler` installs the official TypeScript package.
ESLint and the declaration plugin use the TypeScript 6 JavaScript API through
Microsoft's `@typescript/typescript6` compatibility package. Both aliases are
development dependencies. The release build explicitly calls the compiler alias
so another tool's `tsc` executable cannot change the build.

## 📖 Available Components

| Component | Description |
|---|---|
| `Button` | Primary, secondary, and icon button variants |
| `Input` | Text input with label and validation states |
| `Select` | Dropdown select component |
| `Checkbox` | Checkbox with label support |
| `RadioButton` | Radio group component |
| `Toggle` | On/off switch toggle |
| `Card` | Content container card |
| `Dialog` | Modal dialog component |
| `Accordion` | Expandable/collapsible section |
| `Snackbar` | Toast notification messages |
| `Skeleton` | Loading placeholder skeleton |
| `SideNav` | Side navigation menu |
| `Typography` | Heading and body text components |
| `Theme` | MUI theme customization |
| `TokenShowcase` | Visual display of design tokens |

---

## 📝 Scripts Reference

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle |
| `npm run preview` | Preview the production build locally |
| `npm run storybook` | Start Storybook on port 6006 |
| `npm run build-storybook` | Build static Storybook |
| `npm run lint` | Run ESLint |
