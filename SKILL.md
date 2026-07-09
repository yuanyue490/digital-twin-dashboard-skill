---
name: digital-twin-dashboard
description: 生成、检查或改进数字孪生大屏设计系统、页面规划、静态 HTML 大屏、场景图提示词、资产清单、模拟数据和质量检查。Use for digital twin dashboard, command center, industrial dashboard, smart park, smart city, warehouse, energy, IoT, low-altitude operations, mining, tunnel, equipment monitoring, Figma/Paper/reference-image extraction, screen plan, and dashboard QA tasks.
---

# 数字孪生大屏 Skill

这个 Skill 用来把场景描述、参考图、原型或页面需求，转成一套 Agent 可以稳定执行的数字孪生大屏生成流程。

不要把它包装成“完整自动化数字孪生引擎”。它当前是一套可复用的生成方法：设计系统、页面规划、静态页面、提示词、资产清单、模拟数据和质量检查。

## 先判断任务类型

先把用户请求归到下面一种：

- **创建或更新设计系统**：用户给参考图、Figma、Paper、截图、视觉方向，或者要求沉淀一套可复用的大屏风格规则。
- **生成具体大屏页面**：已经有可用设计系统，或可以从 `assets/systems/` 里选择一套。
- **检查已有大屏**：用户提供 HTML、截图、`screen-plan.json`，或问页面是否可用。
- **整理交付物**：按用户要求输出 `screen-plan.json`、`index.html`、场景提示词、资产清单、模拟数据和质量报告。

如果需求不完整，先做最小合理假设并继续。只有缺失信息会改变整个方向时才追问，例如没有场景、没有目标页面、也没有任何视觉来源。

## 核心规则

- 把“视觉语言”和“页面结构”分开处理。
- 设计系统只定义风格、组件、图表、场景、图标、资产和视觉节奏，不能强行固定某一种页面布局。
- 页面规划负责定义具体页面的布局、区域、模块、主场景来源、资产和检查重点。
- 原型默认只提供结构和信息优先级，不直接提供最终视觉风格。
- 不添加用户没要求、原型没表达、业务也不需要的按钮、筛选器、图表、控制区或装饰模块。
- 保留决定风格辨识度的结构，例如顶部横梁、标题框、菜单按钮、面板标题外壳、斜切指标条、地图边界光、场景标签、底部 Dock 和工具栏。
- 不把有辨识度的大屏结构简化成普通卡片、普通按钮或普通矩形。
- 如果主场景或关键皮肤资产缺失，把页面标成结构预览或 `Needs revision`，不能把占位图当最终稿。
- 生成页面后，只要条件允许，就用浏览器或内置检查脚本验证。

## 执行流程

1. 先读 `references/workflow.md`。
2. 如果要建立设计系统，读 `references/system-builder.md`。
3. 如果要生成页面，读 `references/screen-builder.md`，并从 `assets/systems/` 选择或确认设计系统。
4. 如果要检查结果，读 `references/quality-gates.md`。
5. 如果需要结构化输入，读 `references/request-format.md`。
6. `assets/examples/` 只能当校准参考，不能当固定布局照抄。
7. 如果同时有页面规划和 HTML，运行：

```bash
node scripts/check-screen-output.mjs --plan <screen-plan.json> --html <index.html>
```

## 输出形态

生成具体大屏时，建议输出到：

```txt
outputs/{场景或页面名}/
├── index.html
├── screen-plan.json
├── mock-data.json
├── asset-list.md
├── quality-check.md
└── page-screenshot.png
```

建立设计系统时，建议输出到：

```txt
systems/{设计系统名}/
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

## 随包资源

- `assets/systems/`：可复用的大屏设计系统。
- `assets/examples/`：参考案例、截图、页面规划和质量说明。
- `scripts/check-screen-output.mjs`：轻量页面规划和 HTML 检查工具。
- `scripts/static-server.mjs`：本地静态预览工具。
- `references/`：按需读取的详细流程说明。
