<div align="center">

# Suraj Sureshkumar · 作品集

全栈开发者 Suraj Sureshkumar 的个人作品集网站。

[![Live site](https://img.shields.io/badge/Live-surajsureshkumar.com-0284c7?style=for-the-badge&logo=googlechrome&logoColor=white)](https://www.surajsureshkumar.com)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-9-007FFF?style=flat-square&logo=mui&logoColor=white)
![Playwright](https://img.shields.io/badge/Tested%20with-Playwright-2EAD33?style=flat-square)

[English](README.md) · [Русский](README.ru.md) · **简体中文** · [ಕನ್ನಡ](README.kn.md)

</div>

---

## ✨ 亮点

- 🎨 **三种主题**：浅色、深色，以及适合色觉障碍用户的配色
- ♿ **无障碍设置**：文字最多放大到 200%，可切换 OpenDyslexic 字体，默认使用高辨识度的 Atkinson Hyperlegible Next 字体
- 🔷 **动态六边形背景**：基于 canvas 绘制，彩色波浪扫过页面，并会根据手机屏幕自动调整大小
- 📄 **内置简历查看器**：支持缩放、全屏和下载
- 📜 **滚动显现**：各个板块在进入视野时淡入
- 📱 **响应式布局**：从小屏手机到宽屏桌面都能良好显示

## 🚀 本地运行

### 环境要求

| 工具 | 版本 |
| --- | --- |
| [Node.js](https://nodejs.org) | 20.9 或更高 |
| npm | 随 Node.js 一起安装 |

### 安装步骤

```bash
git clone https://github.com/surajsureshkumar/portfolioWebsite.git
cd portfolioWebsite
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)。

### 常用脚本

| 命令 | 作用 |
| --- | --- |
| `npm run dev` | 启动带热更新的开发服务器 |
| `npm run build` | 构建优化后的生产版本 |
| `npm run start` | 运行生产版本 |
| `npm run lint` | 运行 ESLint |
| `npx playwright test --config tests/playwright.config.ts` | 运行端到端冒烟测试 |

> [!NOTE]
> 首次运行测试前，请先执行 `npx playwright install chromium` 安装浏览器。Husky 的 pre-commit 钩子会在每次提交时运行 ESLint 和冒烟测试。

## 🧰 技术栈

### 框架与语言

| | 技术 | 用途 |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/nextdotjs/000000/ffffff" width="20" alt="" /> | **Next.js 16**（App Router） | 路由、渲染、字体加载和安全响应头 |
| <img src="https://cdn.simpleicons.org/react" width="20" alt="" /> | **React 19** 与 React Compiler | UI 组件，自动处理记忆化 |
| <img src="https://cdn.simpleicons.org/typescript" width="20" alt="" /> | **TypeScript 5** | 为组件和数据提供类型安全 |

### 库

| | 库 | 用途 |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/mui" width="20" alt="" /> | **Material UI 9** | 组件、主题和响应式断点 |
| 💅 | **Emotion** | MUI 背后的 CSS-in-JS 样式引擎 |
| <img src="https://cdn.simpleicons.org/googlefonts" width="20" alt="" /> | **next/font** | 自托管 Atkinson Hyperlegible Next 字体 |
| <img src="https://cdn.simpleicons.org/vercel/000000/ffffff" width="20" alt="" /> | **Vercel Web Analytics** | 注重隐私的访客与页面浏览量统计 |

### 工具

| | 工具 | 用途 |
| --- | --- | --- |
| <img src="https://cdn.simpleicons.org/eslint" width="20" alt="" /> | **ESLint 9** | 使用 Next.js 规则集进行代码检查 |
| 🎭 | **Playwright** | 在 Chromium 中运行端到端冒烟测试 |
| 🐶 | **Husky** + **lint-staged** | 提交前检查 |

## ☁️ 部署

| | |
| --- | --- |
| **托管** | [Vercel](https://vercel.com) |
| **域名** | [https://www.surajsureshkumar.com](https://www.surajsureshkumar.com) |
| **统计** | Vercel Web Analytics |

每次推送到 `main` 分支后，Vercel 都会自动构建并部署。

## 📁 项目结构

```text
src/
├── app/          布局、页面、Provider 和全局样式
├── components/   界面板块：关于我、工作经历、教育、项目、简历等
├── data/         网站展示的内容（个人资料、工作经历、项目……）
├── utils/        通用工具，例如滚动显现和弹窗
└── theme.ts      配色方案、字体和 MUI 主题
public/           简历 PDF、字体和图标
tests/            Playwright 冒烟测试及配置
```

## 📬 联系方式

访问 [surajsureshkumar.com](https://www.surajsureshkumar.com)，点击 **Get in touch** 按钮。

<div align="center">

作者：Suraj Sureshkumar

</div>
