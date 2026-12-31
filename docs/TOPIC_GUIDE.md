# 新增 EHS 专题开发手册与提示词模板

本手册配合根目录 [AGENTS.md](../AGENTS.md) 使用，用于指导后续新增专题时的**结构设计、交互选型、代码复用、质量验收**，并提供可直接复制给任意 AI 模型的提示词模板。

---

## 一、可直接复制的新增专题提示词模板

每次开始一个新专题时，复制下方模板并替换 `[...]` 中的内容即可：

```markdown
请先阅读仓库中的 `AGENTS.md` 与 `docs/TOPIC_GUIDE.md`，然后基于现有规范新增一个交互式 EHS 专题。

- 专题编号与名称：[02 · 有限空间作业安全（Confined Spaces）]
- slug（英文路径名）：[confined-spaces]
- 权威源链接：[https://www.hse.gov.uk/confinedspace/index.htm]（请同时读取该页引用的核心子页面/资源）
- 重点要求：[补充你特别想强调的场景、受众或交互方式，如无可删除此行]

执行要求：
1. 参考 `topics/welding/` 的代码组织与 `assets/css/global.css` 的设计令牌，但根据本专题的真实风险特点设计最合适的可视化与交互模块（不必机械照搬焊接专题的模拟器）。
2. 所有法规数值、标准号、限值与周期必须可溯源到官方源页面，禁止编造。
3. 同步更新 `index.html` 与 `README.md`，不要改动或破坏已有专题。
4. 完成后执行 JS 语法检查、本地静态服务器预览与交互自检（包括零控制台报错、锚点不被双层顶栏遮挡、SVG 文字无重叠、无横向溢出）。
5. 汇报改动文件与验证结果，等我确认后再提交推送到 `main`。
```

---

## 二、标准工作流（5 步）

1. **资料采集**：读取目标官方专题主页、核心子页面与引用资源清单（出版物、指导页、研究报告、视频/工具）。
2. **交互设计**：不要简单把文档拆成卡片，先思考“读者在现场最容易做错哪个判断？”，再选择最匹配的交互形态（见第三节）。
3. **页面与样式实现**：
   - 创建 `topics/<slug>/index.html`、`assets/css/<slug>.css`、`assets/js/<slug>-app.js`。
   - 复用 `assets/css/global.css` 与 `assets/js/main.js`。
4. **入口同步**：
   - 在 `index.html` 中把对应规划卡片移入已发布列表或更新为可点击专题卡片。
   - 在 `README.md` 的“已发布专题”和“目录结构”中补充条目。
5. **验收测试**：完成第四节自检清单，确保可直接在 GitHub Pages 零配置部署。

---

## 三、专题页面推荐骨架

每个专题建议包含以下 6–7 个逻辑模块（按认知顺序排列）：

1. **Hero 标题区 + 关键警示框**：一句话说明专题边界与最高优先级风险红线。
2. **核心法规数字速览条（4 格）**：最需要记住的 4 个硬性指标（限值、周期、阈值、保存期等）。
3. **吸顶章节导航**：与各 `section` 的 `id` 对应，配合 `IntersectionObserver` 高亮当前章节。
4. **2–3 个原创可视化/交互核心模块**（因题制宜）：

| 专题类型 | 推荐交互/可视化模块 |
| --- | --- |
| **作业许可/高危场景**（有限空间、动火、高处） | 工况决策树、气体浓度/高度风险标尺、PTW 许可流程分步器、救援前提核查器 |
| **化学与职业健康**（COSHH、粉尘、噪声、酸洗） | 暴露限值对比条形图、人体受累器官热点图谱、控制层级向导、SDS/急救快速查表 |
| **设备与机械安全**（起重、电气、压力容器） | 正确 vs 错误工况 SVG 对比图、防护罩/联锁模拟、周期检验时间轴 |
| **人机与办公健康**（DSE、人工搬运） | 姿态/负载滑块评估器、距离/重量风险热区图 |

5. **维护/管理时间轴 + 可勾选现场自查清单**：支持 `localStorage` 本地保存进度、百分比进度条、重置与 `window.print()` 打印。
6. **5 道情景掌握度自测**：点击选项即时判定对错并展示官方依据解析。
7. **可筛选官方资源索引库**：按“出版物 / 指导页 / 信息文档 / 研究报告 / 视频与工具”等分类筛选，外链直达官网并附 `target="_blank" rel="noopener noreferrer"`。

---

## 四、可复用代码片段

### 1. 内联 SVG Favicon（专题页 `<head>` 必加）

```html
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='5' fill='%23162026'/%3E%3Crect x='0' y='27' width='32' height='5' fill='%23C45D14'/%3E%3Ctext x='16' y='20' font-family='monospace' font-size='11' font-weight='700' text-anchor='middle' fill='%23FFFFFF'%3EEHS%3C/text%3E%3C/svg%3E">
```

### 2. 双层吸顶导航下的锚点偏移

专题页同时拥有顶栏（`--nav-height: 64px`）与吸顶章节导航，因此所有带 `id` 的章节必须设置：

```css
.guide-section {
  scroll-margin-top: calc(var(--nav-height) + 74px);
}
```

### 3. `localStorage` 自查清单命名约定

```js
const STORAGE_KEY = 'ehs_<slug>_checklist_v1'; // 例：ehs_confined_spaces_checklist_v1
```

### 4. 外链安全属性

所有跳转外部官方源站的 `<a>` 标签必须包含：

```html
target="_blank" rel="noopener noreferrer"
```

---

## 五、本地验证命令

```bash
# 1. JS 语法检查
node --check assets/js/main.js
node --check assets/js/<slug>-app.js

# 2. 启动本地静态预览服务器（不要在仓库根目录留下临时文件）
python3 -m http.server 8123 --bind 127.0.0.1
```

浏览器验证重点：
- 首页及新专题页均无控制台 `error`（含无 `favicon.ico` 404）；
- 依次点击新专题页的每一个交互控件，确认状态与文本正确切换；
- 点击吸顶章节导航中的任意锚点，确认目标章节标题完整可见；
- 检查所有 SVG 状态切换后无文字重叠、无裁切；
- 检查桌面与窄屏均无水平滚动溢出。
