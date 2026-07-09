# System Builder 提取记录

## 来源

```txt
Figma fileKey: e6m6PL1NzNKMqokPOC1OUb
Figma nodeId: 156:456
节点名称: Container
截图: assets/figma-node-156-456.png
提取日期: 2026-05-29
```

## System Extraction Gate 结果

```txt
Needs assets
```

原因：

- 根 Frame 清楚，尺寸为 1920×1080。
- 区域 Frame 清楚：TopBar、LeftPanel、RightPanel、BottomPanel、蒙层。
- 蒙层独立成层，适合沉淀为 EdgeOverlay。
- 卡片和图表容器边界基本清楚。
- 设计稿有若干空白内容槽位，需要在具体页面需求中补真实内容。
- 中心场景当前缺失，只能记录为 SceneViewport 骨架。
- 左侧工具栏、标题图标、环图装饰、时间图标和事件图标已通过 Figma MCP 资源链接下载到本地。

## 结构识别

```txt
RootFrame: Container, 1920×1080
Overlay: 蒙层
TopBar: 顶部全局栏
LeftToolRail: LeftPanel
RightInfoPanel: RightPanel
BottomAnalysisStrip: BottomPanel
CenterStage: TopBar、RightPanel、BottomPanel 与 LeftPanel 之外的背景区域
```

## 设计指纹覆盖

已覆盖：

- EdgeOverlay
- TopBar
- LeftToolRail
- GlassPanelContainer
- InputSection
- BottomAnalysisStrip
- MetricTileGrid
- DonutLegendPanel
- BarChartPanel
- StatusTable
- EventFeed

## 缺口

```txt
sceneBase           missing
leftToolRail        downloaded
sectionTitleIcon    downloaded
donutDecoration     downloaded
eventIcons          downloaded
timeIcon            downloaded
barChartParts       downloaded
```

## 脱敏判断

页面标题为“某某矿厂年度综合监控大屏”，已是中性占位文本。设备名称、编号、任务编号均为占位内容或模拟内容，可作为结构示例保留。

如果后续 Figma 文件中出现真实主体、项目名、中性标识、企业标识、水印或可识别编号，默认不进入可复用设计系统。

## 当前状态

```txt
draft / needs-assets
```

这套 system 可以作为大屏结构和 UI 外壳的复用依据。当前主要剩余缺口是中心场景资产；图标、环图装饰和柱图局部资产已下载到 `assets/figma-mcp-assets/`。
