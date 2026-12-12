<div align="center">

# Suraj Sureshkumar · Портфолио

Личный сайт-портфолио Suraj Sureshkumar, full-stack разработчика.

[![Live site](https://img.shields.io/badge/Live-surajsureshkumar.com-0284c7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.surajsureshkumar.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?style=flat-square&logo=mui&logoColor=white)
![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-2EAD33?style=flat-square)

[English](README.md) · **Русский** · [简体中文](README.zh-CN.md) · [ಕನ್ನಡ](README.kn.md)

</div>

---

## ✨ Особенности

- 🎨 **Три темы**: светлая, тёмная и палитра, удобная для людей с нарушением цветовосприятия
- ♿ **Настройки доступности**: увеличение текста до 200%, переключатель шрифта OpenDyslexic и хорошо читаемый шрифт Atkinson Hyperlegible Next по умолчанию
- 🔷 **Анимированный фон из шестиугольников** на canvas: цветная волна проходит по странице, а размер сетки подстраивается под экран телефона
- 📄 **Встроенный просмотр резюме** с масштабированием, полноэкранным режимом и скачиванием
- 📜 **Появление при прокрутке**: разделы плавно появляются, когда попадают в поле зрения
- 📱 **Адаптивная вёрстка** от маленьких телефонов до широких мониторов

## 🚀 Локальный запуск

### Требования

| Инструмент | Версия |
| --- | --- |
| [Node.js](https://nodejs.org) | 20.9 или новее |
| npm | Устанавливается вместе с Node.js |

### Установка

```bash
git clone https://github.com/surajsureshkumar/portfolioWebsite.git
cd portfolioWebsite
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

### Скрипты

| Команда | Назначение |
| --- | --- |
| `npm run dev` | Запускает сервер разработки с горячей перезагрузкой |
| `npm run build` | Собирает оптимизированную production-версию |
| `npm run start` | Запускает production-сборку |
| `npm run lint` | Запускает ESLint |
| `npx playwright test --config tests/playwright.config.ts` | Запускает end-to-end smoke-тесты |

> [!NOTE]
> Перед первым запуском тестов установите браузер: `npx playwright install chromium`. Pre-commit хук Husky запускает ESLint и smoke-тесты при каждом коммите.

## 🧰 Технологии

### Фреймворки и языки

| | Технология | Для чего |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/nextdotjs/000000/ffffff" width="20" alt="" /> | **Next.js 16** (App Router) | Маршрутизация, рендеринг, загрузка шрифтов и заголовки безопасности |
| <img src="https://cdn.simpleicons.org/react" width="20" alt="" /> | **React 19** с React Compiler | UI-компоненты с автоматической мемоизацией |
| <img src="https://cdn.simpleicons.org/typescript" width="20" alt="" /> | **TypeScript 5** | Типобезопасность компонентов и данных |

### Библиотеки

| | Библиотека | Для чего |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/mui" width="20" alt="" /> | **Material UI 9** | Компоненты, темы и адаптивные брейкпоинты |
| 💅 | **Emotion** | CSS-in-JS движок стилей, на котором работает MUI |
| <img src="https://cdn.simpleicons.org/googlefonts" width="20" alt="" /> | **next/font** | Самостоятельный хостинг шрифта Atkinson Hyperlegible Next |
| <img src="https://cdn.simpleicons.org/vercel/000000/ffffff" width="20" alt="" /> | **Vercel Web Analytics** | Подсчёт посетителей и просмотров без лишнего сбора данных |

### Инструменты

| | Инструмент | Для чего |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/eslint" width="20" alt="" /> | **ESLint 9** | Линтинг с набором правил Next.js |
| 🎭 | **Playwright** | End-to-end smoke-тесты в Chromium |
| 🐶 | **Husky** + **lint-staged** | Проверки перед коммитом |

## ☁️ Развёртывание

| | |
| --- | --- |
| **Хостинг** | [Vercel](https://vercel.com) |
| **Домен** | [https://www.surajsureshkumar.com](https://www.surajsureshkumar.com) |
| **Аналитика** | Vercel Web Analytics |

Каждый push в ветку `main` автоматически собирается и публикуется на Vercel.

## 📁 Структура проекта

```text
src/
├── app/          Layout, страница, провайдеры и глобальные стили
├── components/   Разделы интерфейса: обо мне, опыт, образование, проекты, резюме и другие
├── data/         Контент сайта (профиль, опыт работы, проекты, ...)
├── utils/        Общие помощники, например появление при прокрутке и модальные окна
└── theme.ts      Цветовые палитры, шрифты и тема MUI
public/           PDF резюме, шрифты и логотипы
tests/            Smoke-тесты Playwright и их конфигурация
```

## 📬 Контакты

Откройте [surajsureshkumar.com](https://www.surajsureshkumar.com) и нажмите кнопку **Get in touch**.

<div align="center">

Автор: Suraj Sureshkumar

</div>
