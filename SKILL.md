---
name: digital-twin-dashboard
description: 创建、更新、生成、检查或改进数字孪生大屏的设计系统、页面规划、静态 HTML、场景提示词、资产清单、模拟数据和质量报告。Use when the goal is a digital-twin dashboard, command center, industrial dashboard, smart city or park, warehouse, energy, IoT, low-altitude operations, mining, tunnel, equipment monitoring, Figma/Paper/reference-image design extraction, screen planning, or dashboard QA.
---

# 数字孪生大屏 Skill

把场景描述、参考图、原型或页面需求转成可复用设计系统、页面规划和经过检查的静态大屏。不要把本 Skill 描述成实时 3D 引擎、数据接入平台或完整自动化数字孪生产品。

## 任务路由

先把请求归到一种主任务：

- **建立设计系统**：从参考图、Figma、Paper、截图或视觉方向沉淀可复用规则。
- **生成具体页面**：选择设计系统，先写 Screen Plan，再生成 HTML 和派生产物。
- **检查已有页面**：检查 HTML、截图、Screen Plan、资产缺口和设计一致性。
- **整理交付物**：补齐页面规划、场景提示词、资产清单、模拟数据、截图和质量报告。

需求不完整时使用最小合理假设继续。只有缺失信息会改变整体方向，且用户没有授权 Agent 决定时才暂停。

## 路径和写入边界

- 把本 Skill 安装目录视为只读资源库；相对路径均以 `SKILL.md` 所在目录为基准解析。
- 把用户产物写入用户当前项目或用户指定目录，不要写进 `assets/examples/` 或 `assets/systems/`。
- 只有用户明确要求维护本 Skill 时，才更新随包案例和设计系统。

## 决策边界

- 用户已指定风格、设计系统或参考图时直接沿用，并在结果中说明。
- 用户说“你推荐”“你决定”“直接做”时，采用最匹配且成熟度足够的设计系统继续，不再追问风格。
- 用户未指定风格且未授权 Agent 决定时，推荐 1-2 个候选并一次性询问。
- 用户只说“做一个大屏”时，默认交付 Screen Plan、静态 HTML、模拟数据、资产清单、质量报告和截图，并说明默认范围。
- 用户提供原型但未声明严格复刻时，默认保留信息结构和优先级，允许为目标画布做必要排布调整；只有严格复刻与重组会明显改变结果时才询问。
- 缺少主场景或关键资产，但用户要求继续时，生成明确标注的结构预览并设为 `Needs revision`；不要把占位资产当最终稿。
- 未指定画布时默认 1920x1080；未指定数据精度时使用脱敏示例数据。

## 核心规则

- 分开处理视觉语言和页面结构。
- 设计系统定义风格、组件、图表、场景、图标、资产和视觉节奏，不固定单一页面布局。
- 页面规划定义当前页面的布局、区域、模块、组件匹配、场景来源、资产缺口和质量重点。
- 不添加用户没要求、原型没表达、业务也不需要的按钮、筛选器、图表或装饰模块。
- 保留决定风格辨识度的结构，不把它们简化成普通卡片或矩形。
- 对真实名称、企业标识、水印、编号和业务数据默认脱敏，除非用户明确允许保留。
- 生成页面后运行检查脚本，并在条件允许时进行浏览器检查和截图复核。

## 执行流程

1. 先读 `references/workflow.md`。
2. 建立设计系统时读 `references/system-builder.md`。
3. 生成页面时读 `references/screen-builder.md`。
4. 检查结果时读 `references/quality-gates.md`。
5. 需要结构化输入或 Screen Plan 时读 `references/request-format.md` 和 `references/screen-plan.schema.json`。
6. 选定随包设计系统后，先读该目录的 `SYSTEM.json`，再按其中 `entrypoints` 和 `optionalReferences` 读取所需文件。
7. `assets/examples/` 只用于质量校准和回归测试，不作为固定布局照抄。
8. 同时有 Screen Plan 和 HTML 时运行：

```bash
node <skill-root>/scripts/check-screen-output.mjs --plan <screen-plan.json> --html <index.html>
```

要求浏览器检查必须执行时，安装依赖后增加 `--require-browser`。维护本 Skill 时运行：

```bash
npm run verify
npm run verify:browser
```

## 输出形态

把具体页面写到用户工作区，例如：

```txt
digital-twin-outputs/{场景或页面名}/
├── index.html
├── screen-plan.json
├── mock-data.json
├── asset-list.md
├── quality-check.md
└── page-screenshot.png
```

把新设计系统写到用户工作区，例如：

```txt
digital-twin-systems/{设计系统名}/
├── SYSTEM.json
├── DESIGN.md
├── TOKENS.json
├── COMPONENTS.json
├── CHARTS.json
├── SCENE.json
├── LAYOUT.json
├── ASSET_MAP.json
├── COMPONENT_SHOWCASE.html
└── assets/
```

随包资源位于 `assets/systems/`、`assets/examples/`、`scripts/` 和 `references/`。
