# Screen Builder 参考

当目标是基于已有设计系统生成具体大屏页面时，使用 Screen Builder。

## 输入

需要明确或合理推断：

- 页面标题，
- 业务场景，
- 选定设计系统，
- 画布尺寸，未指定时通常使用 1920x1080，
- 主场景或主视觉区域，
- 按区域分组的模块清单，
- 输出内容，
- 已有资产和资产缺口。

## 主流程

1. 读取用户最新要求。
2. 选择或确认设计系统。
3. 读取该设计系统的 `DESIGN.md`、`COMPONENTS.json`、`CHARTS.json`、`SCENE.json`、`LAYOUT.json` 和组件展示页。
4. 把用户原型或需求当作结构和信息优先级来读。
5. 创建 `screen-plan.json`。
6. 通过生成前检查。
7. 从 Screen Plan 生成页面和派生产物。
8. 做质量检查，不通过则返工。

## Screen Plan 必须包含

```txt
designSystem.name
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
```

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
