# Digital Twin Dashboard Skill · 数字孪生大屏 / 智慧城市 / 工业指挥中心 ![Skill](https://img.shields.io/badge/Skill-Agent-111111?style=flat-square) ![Dashboard](https://img.shields.io/badge/Dashboard-1920%C3%971080-0E8F68?style=flat-square) ![HTML](https://img.shields.io/badge/HTML-Static-0A7CFF?style=flat-square) ![Codex](https://img.shields.io/badge/Codex-Supported-222222?style=flat-square) ![Claude Code](https://img.shields.io/badge/Claude%20Code-Compatible-6B5B95?style=flat-square)

一个面向 Agent 的数字孪生大屏 Skill。把行业场景、页面需求、参考图或设计稿交给 AI Agent，它可以按固定流程生成**设计系统、页面规划、静态 HTML 大屏、资产清单、模拟数据和质量检查报告**。

- **4 套内置设计系统**：覆盖深色指挥管控、蓝色数据中枢、沉浸式作业态势、地图运营分析等常见大屏风格
- **标准 1920×1080 大屏示例**：内置上海浦东智慧城市数字孪生标准示例，包含菜单切页、楼宇能耗、告警事件和动态数据
- **生成前后都有检查**：先按统一模板产出 `screen-plan.json`，再生成页面，并用脚本检查必填内容、资源加载、运行错误、溢出、文字和图标
- **不是一次性贴图**：产物是 HTML、JSON、Markdown 等可继续修改的文件，适合 Agent 二次迭代

![标准示例截图](assets/examples/standard-shanghai-pudong-smart-city/page-screenshot.png)

## 30 秒开始

先安装浏览器检查依赖：

```bash
npm install
```

运行全包基础检查：

```bash
npm run verify
```

运行包含真实浏览器的完整检查：

```bash
npm run verify:browser
```

也可以只检查标准示例：

```bash
npm run check:screen -- --plan assets/examples/standard-shanghai-pudong-smart-city/screen-plan.json --html assets/examples/standard-shanghai-pudong-smart-city/index.html
```

Windows PowerShell 如果拦截 `npm`，使用：

```powershell
npm.cmd run check:screen -- --plan assets\examples\standard-shanghai-pudong-smart-city\screen-plan.json --html assets\examples\standard-shanghai-pudong-smart-city\index.html
```

安装后可以直接对 Agent 说：

```txt
使用 $digital-twin-dashboard 做一个园区能源管理大屏，包含能耗、告警、设备状态和动态数据。
```

也可以试这些请求：

```txt
使用 $digital-twin-dashboard 从这张参考图中提炼一套大屏设计系统。
使用 $digital-twin-dashboard 生成一个智慧城市数字孪生大屏，画布 1920×1080。
使用 $digital-twin-dashboard 检查这个大屏 HTML 和 screen-plan.json。
```

## 效果

- **固定大屏画布**：默认面向 1920×1080 指挥中心屏幕
- **设计系统优先**：先选择或生成设计系统，再生成具体页面，避免每次从零猜风格
- **页面规划先行**：`screen-plan.json` 明确页面目标、布局、区域、模块、组件匹配、资产缺口和检查重点
- **多类交付物**：可输出静态 HTML、场景提示词、资产清单、模拟数据和质量报告
- **可检查可返工**：内置脚本检查页面规划字段、页面溢出、文字裁切、SVG 图标和图标按钮对齐
- **明确资产缺口**：真实 GIS、BIM、三维模型或客户资产缺失时，会标记为 `Needs revision`，不把占位图伪装成最终稿

## 内置设计系统

| 设计系统 | 适合场景 | 特点 |
|---|---|---|
| `ai-structure-dark-mining-control` | 安全监测、设备态势、风险告警、集中管控 | 深色管控台、黑玻璃面板、告警列表、沉浸式主场景 |
| `industrial-circular-economy-blue-twin` | 运营总览、资源调度、能耗管理、区域态势 | 蓝色数据中枢、侧边面板、顶部导航、底部 Dock |
| `tunnel-boring-dark-command` | 作业进度、设备控制、流程监控、现场协同 | 深色沉浸式主场景、工具栏、底部信息带、右侧控制组 |
| `urban-low-altitude-operations-green-map` | 地图态势、区域运营、事件分布、空间分析 | 绿色地图风格、场景标签、告警、图表面板 |

## 内置示例

| 示例 | 说明 |
|---|---|
| `standard-shanghai-pudong-smart-city` | `needs-assets`：规划检查通过，正式项目仍需真实城市场景 |
| `industrial-energy-management-20260529` | `validated`：工业能源管理静态展示案例，已脱敏 |
| `logistics-warehouse-20260512` | `validated`：物流仓储沉浸式展示案例，已脱敏 |
| `urban-low-altitude-green-map-page-test-20260526` | `needs-assets`：组件组合已验证，正式项目仍需真实地图 |

## 适合 / 不适合

**适合：**

- 智慧城市、园区运营、工业能源、仓储物流、矿山设备、隧道施工等数字孪生大屏
- 需要先沉淀设计系统，再反复生成同风格页面的项目
- 需要 Agent 输出结构化页面规划、资产清单和质量检查的工作流
- 需要本地静态 HTML 原型或可继续迭代的演示页面

**不适合：**

- 需要真实三维引擎、实时数据接入和生产级运维的完整数字孪生平台
- 没有文件系统读写能力的纯网页 Chatbot
- 需要逐像素复刻某个商业项目且不能提供授权资产的场景

## 为什么先做设计系统，再做页面

数字孪生大屏如果只按单页需求生成，很容易变成“深色背景 + 普通卡片 + 几个图表”。这个 Skill 把流程拆成两层：

1. **System Builder**：从参考图、Figma、Paper、截图或风格描述里提炼可复用的视觉语言、组件结构、图表风格、主场景规则和资产缺口。
2. **Screen Builder**：调用已有设计系统，按具体业务需求生成页面规划、静态页面和检查报告。

这样做的目标是：让多个页面共享同一套视觉和组件规则，而不是每次重新发明一个大屏。

## 安装

如需生成完整备份，运行 `python scripts/package-skill.py`。文件会生成在 `dist/`：
`digital-twin-dashboard.zip` 是完整 ZIP，
`digital-twin-dashboard.skill` 是同一内容的 `.skill` 文件。完整包超过部分平台的 100 项上传限制。
Codex 本地安装直接复制下述文件夹即可。

上传有 100 项限制的平台时，运行 `python scripts/package-skill.py --slim`，
生成 `dist/digital-twin-dashboard-upload.zip`。上传包保留全部设计系统、检查脚本和一套示例页面，
省去回归示例及不影响使用的附属文件；打包时会检查 ZIP 内的文件和目录总数不超过 100。

### 方式一：拷贝到 Codex Skill 目录

把整个文件夹复制到：

```txt
~/.codex/skills/digital-twin-dashboard
```

Windows 示例：

```powershell
Copy-Item -Recurse digital-twin-dashboard-skill $env:USERPROFILE\.codex\skills\digital-twin-dashboard
```

### 方式二：拷贝到 Claude Code Skill 目录

把整个文件夹复制到：

```txt
~/.claude/skills/digital-twin-dashboard
```

### 方式三：让 Agent 帮你安装

把下面这段话发给有文件系统权限的 Agent：

```txt
请帮我安装 digital-twin-dashboard 这个 Skill。把当前的 digital-twin-dashboard-skill 文件夹复制到我的 Skill 目录中：Codex 使用 ~/.codex/skills/digital-twin-dashboard，Claude Code 使用 ~/.claude/skills/digital-twin-dashboard。复制后检查 SKILL.md、references/、assets/、scripts/ 是否存在。
```

## 触发方式

装好后，可以直接说：

```txt
使用 $digital-twin-dashboard 做一个工业能源大屏。
使用 $digital-twin-dashboard 从这张图提炼一个数字孪生大屏设计系统。
使用 $digital-twin-dashboard 生成智慧城市运营大屏，包含告警、能耗和动态数据。
使用 $digital-twin-dashboard 检查这个大屏页面有没有溢出、文字裁切和资产缺口。
```

## 使用流程

1. **描述需求**：说明行业场景、页面标题、核心模块和是否有参考图。
2. **选择设计系统**：没有指定时，Agent 推荐最匹配的系统；用户授权 Agent 决定时直接采用首选方案。
3. **生成 Screen Plan**：先产出页面规划，明确布局、模块、组件、资产和质量重点。
4. **生成静态页面**：输出 1920×1080 HTML 大屏和模拟数据。
5. **运行检查**：用内置脚本检查字段完整性、页面溢出、文字裁切和图标问题。
6. **记录缺口**：真实地图、BIM/GIS、三维模型或客户资产缺失时，写入资产清单和质量报告。

## 包内结构

```txt
digital-twin-dashboard-skill/
├── SKILL.md
├── README.md
├── agents/
│   └── openai.yaml
├── references/
│   ├── workflow.md
│   ├── system-builder.md
│   ├── screen-builder.md
│   ├── quality-gates.md
│   ├── request-format.md
│   └── screen-plan.schema.json
├── assets/
│   ├── systems/
│   └── examples/
├── scripts/
│   ├── check-screen-output.mjs
│   ├── verify-skill.mjs
│   └── static-server.mjs
└── package.json
```

## 平台支持

| 平台 | 状态 | 说明 |
|---|---|---|
| Codex | 支持 | 内置 `agents/openai.yaml`，可读写文件并执行检查脚本 |
| Claude Code | 结构兼容 | 可作为本地 Skill 使用；当前自动回归以 Codex 工作流为准 |
| Cursor / 其他本地 Agent | 可用 | 需要能读写文件并运行 Node.js |
| 普通网页 Chatbot | 不推荐 | 无法稳定读写文件、生成多文件产物和运行检查脚本 |

## License

MIT License. See [LICENSE](LICENSE).

## 当前状态

- 中文主文档：已完成
- 页面规划模板：`1.0`
- 四个示例：基础规划检查全部通过
- 浏览器完整检查：安装依赖后运行 `npm run verify:browser`
- 标准画布：1920×1080

注意：标准示例中的城市主场景为代码绘制的中性示例，不包含真实 GIS、BIM 或三维城市资产。正式项目应替换为已授权的真实资产。
