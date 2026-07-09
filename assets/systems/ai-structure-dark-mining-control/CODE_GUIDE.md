# 代码生成指南

## 根容器

页面根容器固定为 1920×1080。所有绝对定位以根容器为坐标原点。

## 区域顺序

生成页面时按以下层级组织：

```txt
background
edgeOverlay
centerStage
leftToolRail
rightInfoPanel
bottomAnalysisStrip
topBar
popover
```

## 组件处理

- `EdgeOverlay` 必须单独渲染。
- `GlassPanelContainer` 作为右侧和底部外层容器。
- `InputSection` 是面板内部模块，不要再套完整卡片。
- `MetricTileGrid`、`BarChartPanel`、`StatusTable`、`EventFeed` 根据内容结构选择。
- `EmptyFieldPanel` 只能作为缺口或预留槽位，不能用随机图表填充。

## 资产处理

如果没有从 Figma 导出的 SVG/PNG：

- 左侧工具栏可以先用结构占位，但必须标记为近似。
- 标题图标可以用同尺寸开源图标临时代替。
- 环图装饰不要手工乱画，可先用普通环图占位并记录差异。
- 中心场景必须由用户资产、Figma 导出、AI 生成或运行时 3D 提供。

## 检查重点

- 顶部栏、右侧面板、底部数据带不能互相重叠。
- 底部模块内容区不能贴底。
- 标题图标和文字必须视觉居中。
- 左侧圆形工具按钮不能退化成普通小圆点。
- 中心场景缺失时，页面状态必须标记为 `Needs assets`。
