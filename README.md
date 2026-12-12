<div align="center">

# Suraj Sureshkumar · Portfolio

Personal portfolio website of Suraj Sureshkumar, full-stack developer.

[![Live site](https://img.shields.io/badge/Live-surajsureshkumar.com-0284c7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.surajsureshkumar.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?style=flat-square&logo=mui&logoColor=white)
![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-2EAD33?style=flat-square)

**English** · [Русский](README.ru.md) · [简体中文](README.zh-CN.md) · [ಕನ್ನಡ](README.kn.md)

</div>

---

## ✨ Highlights

- 🎨 **Three themes**: light, dark and a colour-blind-safe palette
- ♿ **Accessibility controls**: text scaling up to 200%, an OpenDyslexic font toggle and the highly legible Atkinson Hyperlegible Next as the default font
- 🔷 **Animated hexagon background** drawn on canvas, with a colour wave that sweeps across the page and resizes to fit phones
- 📄 **Built-in resume viewer** with zoom, full screen and download
- 📜 **Scroll reveal**: sections fade in as they come into view
- 📱 **Responsive** from small phones to wide desktops

## 🚀 Running it locally

### Prerequisites

| Tool | Version |
| --- | --- |
| [Node.js](https://nodejs.org) | 20.9 or later |
| npm | Comes with Node.js |

### Setup

```bash
git clone https://github.com/surajsureshkumar/portfolioWebsite.git
cd portfolioWebsite
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates an optimised production build |
| `npm run start` | Serves the production build |
| `npm run lint` | Runs ESLint |
| `npx playwright test --config tests/playwright.config.ts` | Runs the end-to-end smoke tests |

> [!NOTE]
> Before running the tests for the first time, install the browser with `npx playwright install chromium`. A Husky pre-commit hook runs ESLint and the smoke tests on every commit.

## 🧰 Tech stack

### Frameworks and languages

| | Technology | Used for |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/nextdotjs/000000/ffffff" width="20" alt="" /> | **Next.js 16** (App Router) | Routing, rendering, font loading and security headers |
| <img src="https://cdn.simpleicons.org/react" width="20" alt="" /> | **React 19** with the React Compiler | UI components, with memoisation handled automatically |
| <img src="https://cdn.simpleicons.org/typescript" width="20" alt="" /> | **TypeScript 5** | Type safety across components and data |

### Libraries

| | Library | Used for |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/mui" width="20" alt="" /> | **Material UI 9** | Components, theming and responsive breakpoints |
| 💅 | **Emotion** | CSS-in-JS styling engine behind MUI |
| <img src="https://cdn.simpleicons.org/googlefonts" width="20" alt="" /> | **next/font** | Self-hosted Atkinson Hyperlegible Next font |
| <img src="https://cdn.simpleicons.org/vercel/000000/ffffff" width="20" alt="" /> | **Vercel Web Analytics** | Privacy-friendly visitor and page-view counts |

### Tooling

| | Tool | Used for |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/eslint" width="20" alt="" /> | **ESLint 9** | Linting with the Next.js rule set |
| 🎭 | **Playwright** | End-to-end smoke tests in Chromium |
| 🐶 | **Husky** + **lint-staged** | Pre-commit checks |

## ☁️ Deployment

| | |
| --- | --- |
| **Hosting** | [Vercel](https://vercel.com) |
| **Domain** | [https://www.surajsureshkumar.com](https://www.surajsureshkumar.com) |
| **Analytics** | Vercel Web Analytics |

Every push to `main` is built and deployed by Vercel automatically.

## 📁 Project structure

```text
src/
├── app/          Layout, page, providers and global styles
├── components/   UI sections: about, experience, education, projects, resume, and more
├── data/         Content shown on the site (profile, experience, projects, ...)
├── utils/        Shared helpers such as scroll reveal and modals
└── theme.ts      Colour palettes, fonts and the MUI theme
public/           Resume PDF, fonts and logos
tests/            Playwright smoke tests and config
```

## 📬 Contact

Visit [surajsureshkumar.com](https://www.surajsureshkumar.com) and use the **Get in touch** button.

<div align="center">

Made by Suraj Sureshkumar

</div>
