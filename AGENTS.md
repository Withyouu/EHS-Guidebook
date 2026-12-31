# AGENTS.md — EHS Guidebook 协作与新增专题规范

本文件面向所有在本仓库工作的 AI 编程助手与协作者。在新增或修改任何专题前，请先阅读本文件与 [docs/TOPIC_GUIDE.md](./docs/TOPIC_GUIDE.md)。

## 1. 项目定位与技术约束

- **站点目标**：面向 GitHub Pages 发布的静态、可视化、交互式 EHS（环境、健康与安全）专题指南库。
- **零构建依赖**：仅使用原生 HTML5、Vanilla CSS、Vanilla JavaScript（ES6+）。**禁止**引入 Tailwind CSS、React/Vue、Vite/Webpack 等框架或构建步骤。
- **根目录规则**：保留 `.nojekyll` 文件，确保 GitHub Pages 原样提供所有静态文件。
- **内容语言**：中文为主，保留关键英文 EHS 术语、法规缩写、出版物编号与标准号（如 `LEV`、`RPE`、`COSHH`、`PTW`、`WEL`、`HSG139`、`BS EN ISO 25980` 等）。
- **相对路径**：所有页面内引用必须使用相对路径（根目录 `./assets/...`，专题页 `../../assets/...`），以确保在 `https://<user>.github.io/EHS-Guidebook/` 子路径下正常加载。

## 2. 目录与命名规范

```text
EHS-Guidebook/
├── .nojekyll
├── AGENTS.md                   # AI 助手与协作者必读规范（本文件）
├── README.md                   # 项目概览与 GitHub Pages 部署说明
├── docs/
│   └── TOPIC_GUIDE.md          # 新增专题详细手册与可直接复制的提示词模板
├── index.html                  # 专题库首页（新增专题后须更新此处入口）
├── assets/
│   ├── css/
│   │   ├── global.css          # 全局设计令牌、顶栏、页脚、按钮、响应式与打印样式
│   │   └── <slug>.css          # 各专题专属样式（例：welding.css）
│   └── js/
│       ├── main.js             # 全局导航折叠与阅读进度条
│       └── <slug>-app.js       # 各专题专属交互逻辑（例：welding-app.js）
└── topics/
    └── <slug>/
        └── index.html          # 专题主页面（例：topics/welding/index.html）
```

- `<slug>` 使用小写英文 + 连字符（kebab-case），如 `confined-spaces`、`coshh`、`work-at-height`。
- `localStorage` 键名必须带专题命名空间：`ehs_<slug>_<feature>_v1`（例：`ehs_welding_checklist_v1`），严禁与已有专题冲突。

## 3. 视觉与设计系统红线

新增专题必须复用 `assets/css/global.css` 的 CSS 变量与视觉气质（**瑞士技术手册 / 工业安全编辑风格**）：

- **色彩令牌**：
  - 画布背景：`--bg-page` (`#F6F4EF`)、卡片表面：`--bg-surface` (`#FFFFFF`)、次级底色：`--bg-subtle` (`#ECE9E1`)
  - 文本墨色：`--text-primary` (`#162026`)、次要文本：`--text-secondary` (`#465560`)、弱化文本：`--text-muted` (`#687680`)
  - 功能强调色：安全琥珀 `--accent-amber` (`#C45D14`)、控制青 `--accent-teal` (`#0F6A64`)、警示红 `--accent-crimson` (`#B42318`)
- **字体**：沿用 `Inter` + `Noto Sans SC`（正文），`JetBrains Mono`（法规数值、标准号、代码标签）。
- **禁止的视觉套路**：不要改用深色霓虹仪表盘、紫色/亮边发光卡片、文字渐变、网格线背景、无意义装饰徽章或占位图片。示意图优先使用简洁、清晰的内联 SVG。

## 4. 权威性与防幻觉要求

1. **先抓源再编写**：编写前必须实际读取目标官方网页（如 HSE、OSHA、NIOSH 等）及页面引用的关键子页面/文档。
2. **数值可溯源**：所有职业接触限值（WEL）、检验周期、防护因数（APF）、氧气浓度阈值、记录保存年限、标准号与法规年份必须能直接溯源到官方源页面，**严禁编造或凭模糊记忆填写**。
3. **免责声明**：专题页脚必须保留依据说明与合规免责提示（仅供学习参考，实际作业须以当地现行法规及企业书面风险评估为准）。

## 5. 必查交互与排版细节

新增专题交付前必须逐项自检：

- [ ] `<head>` 包含内联 SVG Favicon（避免 `favicon.ico` 404 控制台报错）、`<title>` 与 `<meta name="description">`。
- [ ] 存在阅读进度条（`#reading-progress-bar`）与吸顶章节导航，且所有锚点 `section` 设置 `scroll-margin-top: calc(var(--nav-height) + 74px);`（防止双层吸顶导航遮挡标题）。
- [ ] 所有交互式 SVG 图表在各种状态下均无文字重叠、裁切或溢出容器。
- [ ] 页面在桌面端（`1280px`）与移动端（`390px`）均无横向滚动条。
- [ ] 已使用 `node --check assets/js/<slug>-app.js` 校验 JS 语法无误。
- [ ] 已在本地静态服务器打开并实测所有交互控件，确认零控制台报错。
- [ ] 已同步更新 `index.html` 与 `README.md`，且未破坏现有专题（如 `topics/welding/`）。
- [ ] 先汇报改动文件与验证结果，获得用户确认后再提交并推送到 `main`。
