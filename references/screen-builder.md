# Screen Builder 参考

当目标是基于已有设计系统生成具体大屏页面时，使用 Screen Builder。

## 输入

需要明确或合理推断：

- 页面标题，
- 业务场景，
- 用户确认过的设计系统或视觉风格，
- 画布尺寸，未指定时通常使用 1920x1080，
- 主场景或主视觉区域，
- 按区域分组的模块清单，
- 输出内容，
- 原型或参考图的改动边界，
- 已有资产和资产缺口。

## 主流程

1. 读取用户最新要求。
2. 选择设计系统：用户已指定时直接沿用；用户已授权 Agent 决定时采用推荐排第一的系统；其余情况推荐 1-2 个候选并一次性询问。
3. 推断输出范围：用户没有说明时默认全套静态交付，并在结果中说明。
4. 处理原型边界：默认保留信息结构和优先级，允许为目标画布做必要适配；只有严格复刻或大幅重组会改变结果时才询问。
5. 处理关键资产：用户要求继续时生成结构预览并标记 `Needs revision`；只有用户明确要求最终真实资产且无法替代时才暂停。
6. 读取设计系统的 `SYSTEM.json`，再读取 `TOKENS.json`、`DESIGN.md`、`COMPONENTS.json`、`CHARTS.json`、`SCENE.json`、`LAYOUT.json`、`ASSET_MAP.json` 和组件展示页；按任务读取图标、代码、面板或提示词参考。
7. 把用户原型或需求当作结构和信息优先级来读。
8. 创建 `screen-plan.json`。
9. 通过生成前检查。
10. 从 Screen Plan 生成页面和派生产物。
11. 做质量检查，不通过则返工。

## 风格决策要求

Screen Builder 阶段必须把风格选择交给用户确认。

- 用户明确指定设计系统、视觉风格或参考图时，可以直接沿用，但要在回复中说明将使用该风格。
- 用户只给业务场景、页面模块或主题，且没有授权 Agent 决定时，推荐最匹配的 1-2 个系统并各用一句话说明原因。
- 需要询问时，在生成 `screen-plan.json` 和 HTML 前完成。
- 用户回复“你推荐就行”“直接做”或同义表达时，使用推荐排第一且成熟度足够的系统继续。

## 其他确认要求

- 输出范围不清楚时默认生成全套静态交付物；用户明确只要其中一项时缩小范围。
- 用户提供原型、截图或参考页面时，默认保留信息结构，不擅自增加模块。
- 主场景或关键资产缺失时说明缺口；用户要求继续则生成结构预览，否则在最终真实资产不可替代时询问。
- 画布尺寸未指定时可以默认 1920x1080，但要在 `screen-plan.json` 和回复中说明这是默认值。
- 模拟数据未指定时可以使用脱敏示例数据，但不得伪装成真实业务数据。

## Screen Plan 必须包含

```txt
schemaVersion = "1.0"
designSystem.name
designSystem.source
page.title
page.canvas.width
page.canvas.height
layout.pattern
layout.reason
regions
modules
requiredDesignFingerprints
componentMatches
componentGaps
assetGaps
qualityFocus
generationGate.status
confirmationLog
```

完整约束以 `references/screen-plan.schema.json` 为准。

固定高度面板要明确标题高度、控件、图表或表格区域、可见行数和底部留白。

## 布局原则

- 按原型或需求确定区域关系和信息优先级。
- 不要照抄随包案例布局，除非它确实符合当前需求。
- 不要让设计系统样例覆盖用户已经明确的结构。
- 如果页面有中心场景，必须说明场景来源：用户提供、导出、AI 生成、占位或缺失。
- 如果主场景缺失，页面状态应标为 `Needs revision` 或结构预览。

## 组件匹配

先按信息结构匹配，不按业务名称匹配：

```txt
metric
trend
progress
ratio
status
list
table
media
control
scene-label
```

兜底顺序：

```txt
直接复用
变体复用
组合生成
页面专用临时组合
组件缺口报告
```

不要把核心信息退化成裸数字、裸图表或普通卡片。

## HTML 输出规则

- 直接生成可用的大屏页面，不做营销落地页。
- 按目标画布比例和稳定尺寸构建。
- 尽量使用本地资产。
- 清晰操作用 SVG 或图标，不用无意义几何图形冒充业务图标。
- 不添加用户没有要求的界面文案。
- 确保文字不溢出、不重叠。
- 场景标签和弹窗必须留在主场景区域内。
- 生成 HTML 后，尽量做视觉检查并运行内置检查脚本。
