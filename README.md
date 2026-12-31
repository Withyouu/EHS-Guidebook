# EHS Guidebook — 职业健康与安全交互式专题库

一个面向 GitHub Pages 发布的静态、可视化、交互式 EHS（环境、健康与安全）专题指南站点。项目采用原生 HTML / CSS / JavaScript 构建，无需任何构建步骤，推送到 GitHub 后即可直接通过 GitHub Pages 部署访问。

## 已发布专题

1. **[01 · 焊接与切割安全（Welding）](./topics/welding/index.html)**
   - **权威依据**：[UK HSE — Welding](https://www.hse.gov.uk/welding/index.htm) 及其引用的核心资源（COSHH Essentials WL 系列、HSG139、EIS45、INDG307、IARC Volume 118 等）。
   - **交互特色**：
     - 焊接控制层级与合规决策向导（按频率、场所、工艺、材质、时长动态生成 LEV/RPE/健康监护方案）
     - 焊接人体健康风险交互图谱（点击部位查看急性/慢性危害与防护要求）
     - 移动式 LEV 捕获区与呼吸带气流可视化模拟器
     - 专项风险深潜（有限空间窒息、酸洗膏氢氟酸急救与 WEL 对比、氧-丙烷预热爆炸机理、电气与杂散电流）
     - 可保存进度的现场合规自查清单（`localStorage` + 打印友好）
     - 情景掌握度自测（5 题即时解析）
     - 可筛选的 HSE 官方资源索引库
2. **[02 · 肌肉骨骼疾病（Musculoskeletal disorders）](./topics/msd/index.html)**
   - **权威依据**：[UK HSE — Musculoskeletal disorders](https://www.hse.gov.uk/msd/index.htm) 及其关于手工搬运、DSE、背部/上下肢疾病、评估工具、法律与健康监测的核心子页面。
   - **交互特色**：
     - 任务改进工作台：按搬运、重复性上肢任务、DSE 与工作组织，依次观察任务、听取员工经验并讨论改进，不输出风险等级
     - 风险控制原则、可保存的本地现场核查清单与情景自测
     - HSE 评估工具与官方资源索引，明确网页正文与未读取 PDF 的状态
3. **[03 · 电气安全（Electrical Safety）](./topics/electrical-safety/index.html)**
   - **权威依据**：[UK HSE — Electrical safety](https://www.hse.gov.uk/electricity/index.htm) 及其已读取的电气危险、作业隔离、架空线、地下服务设施、设备维护、PAT 和爆炸性环境指导页。
   - **交互特色**：
     - 能源路径与控制边界图：按设备作业、架空线、地下电缆、便携设备和爆炸性环境查看危险源、暴露路径与控制重点
     - 通过设备环境与状态选择器理解风险导向的检查维护原则（不输出固定 PAT 周期）
     - 本地保存的作业前自查清单与 5 题情景自测
     - HSE 资源索引区分已读取网页与“仅收录链接 / 未读取正文”的出版物
4. **[04 · 急救（First aid）](./topics/first-aid/index.html)**
   - **权威依据**：[UK HSE — First aid](https://www.hse.gov.uk/firstaid/index.htm) 及工作场所急救、雇主职责、急救人员、员工与常见问题页面；《Health and Safety (First-Aid) Regulations 1981》第 3、4 条。
   - **交互特色**：
     - “事前配置—事件中职责—事后记录”响应链切换，展示各阶段的角色边界与核查提示
     - 工作场所、人员与危险因素的需求评估观察框架，不输出安全等级或法定人数
     - 本地保存的安排核查项与已读取 / 仅收录链接资源索引

## 目录结构

```text
EHS-Guidebook/
├── .nojekyll                   # 禁用 GitHub Pages Jekyll 构建
├── AGENTS.md                   # AI 助手与协作者开发规范
├── README.md                   # 项目说明与部署指南
├── docs/
│   └── TOPIC_GUIDE.md          # 新增专题详细手册与提示词模板
├── index.html                  # 专题库首页（可扩展多专题入口）
├── assets/
│   ├── css/
│   │   ├── global.css          # 全局设计令牌、排版与响应式布局
│   │   ├── first-aid.css       # 急救专题响应链与交互组件样式
│   │   ├── electrical-safety.css # 电气安全专题交互组件与图示样式
│   │   ├── msd.css             # 肌肉骨骼疾病专题交互组件与图谱样式
│   │   └── welding.css         # 焊接专题交互组件与可视化样式
│   └── js/
│       ├── main.js             # 首页与通用交互
│       ├── first-aid-app.js    # 急救响应链与本地核查清单交互
│       ├── electrical-safety-app.js # 电气安全情景、清单、测验与资源筛选
│       ├── msd-app.js          # MSD 身体图谱、任务初筛、清单、测验与资源筛选
│       └── welding-app.js      # 焊接专题交互决策器、模拟器、清单与测验逻辑
└── topics/
    ├── electrical-safety/
    │   └── index.html          # 专题 03：电气安全交互式指南
    ├── first-aid/
    │   └── index.html          # 专题 04：急救交互式指南
    ├── msd/
    │   └── index.html          # 专题 02：肌肉骨骼疾病交互式指南
    └── welding/
        └── index.html          # 专题 01：焊接安全交互式指南
```

## 新增专题规范

如需在本仓库继续补充其他 EHS 专题（或使用其他 AI 模型协作开发），请先参阅：
- **[AGENTS.md](./AGENTS.md)**：项目架构、设计令牌、防幻觉要求与交付自检红线。
- **[docs/TOPIC_GUIDE.md](./docs/TOPIC_GUIDE.md)**：可直接复制的新增专题提示词模板、交互选型建议与验证命令。

## GitHub Pages 发布步骤

1. 将本仓库代码提交并推送至 GitHub 仓库 `Withyouu/EHS-Guidebook` 的 `main` 分支。
2. 打开仓库的 **Settings → Pages**。
3. 在 **Build and deployment** 下选择 **Deploy from a branch**。
4. Branch 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
5. 等待约 1 分钟后即可通过 `https://withyouu.github.io/EHS-Guidebook/` 访问。

## 免责声明与参考说明

本站点内容依据各专题注明的国家/地区法律法规、监管机构指南、技术标准及专业协会公开资料整理，旨在通过可视化与交互方式辅助理解与学习。本站点仅供安全学习与内部交流参考，实际作业必须遵循当地现行法律法规及企业书面风险评估。
