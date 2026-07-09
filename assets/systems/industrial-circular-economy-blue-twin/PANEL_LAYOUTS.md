# 面板结构与内部布局

## 基本判断

数据可视化大屏的侧栏/侧边面板 UI 不能只按“一个面板一个容器”处理。

这套规则适用于：

- 经典左右双侧布局
- 单边面板布局
- 浮动侧栏
- 详情抽屉
- 局部悬浮信息面板

单边布局只是只在一侧应用同样规则，不代表可以把面板结构简化成普通卡片。

需要先拆成三层：

```txt
外层面板结构
  标题和背板是什么关系

内部内容布局
  背板里面的数据、图表、表格如何排布

内容单元
  KPI、图标指标、状态块、表格行、事件项等最小复用颗粒
```

## 外层面板结构

### detached-title

标题和内容背板拆分。

适合：

- 大标题面板
- 图表主模块
- 侧边主要模块
- 标题装饰较强的模块

判断特征：

- 标题区有独立装饰、图标或发光线。
- 内容区从标题下方开始。
- 标题和内容背板可以有不同高度或边界。
- 标题栏即使没有内容区也能被识别为独立视觉结构。
- 适合高度较高、业务权重较大的侧边模块。

### embedded-title

标题直接放在同一个背板内部。

适合：

- 紧凑指标组
- 小型表格
- 列表
- 事件流

判断特征：

- 标题和内容共用同一个暗色背板。
- 标题下方直接进入数据区。
- 面板高度通常较小。
- 标题装饰弱于 `detached-title`，不会形成独立标题壳。
- 内容区与标题区通常共享同一套边框或背景。

### decorated-embedded-title

标题仍在同一个背板内部，但有强装饰和独立视觉权重。

适合：

- 标题没有和内容区完全分离。
- 标题左侧有明显图标、角标、发光线或局部异形。
- 视觉权重高于普通嵌入标题。

判断特征：

- 标题和内容仍共用整体背板。
- 标题装饰接近独立标题栏。
- 属于稳定外壳类型。

### titleless-block

没有独立标题，只是面板内部的小块。

适合：

- KPI 小块
- 表格行
- 事件项
- 图例
- 小型状态块

判断特征：

- 必须依附在完整面板内。
- 不能单独升级成一个完整面板。
- 没有完整面板标题、边框和背板关系。
- 常作为 `PanelShell` 内部的子结构出现。

## 外壳误判警戒

以下情况不能直接升级成完整面板：

- 单个 KPI 小块。
- 图表里的图例和标签。
- 表格的一行或一组状态。
- 事件流中的单条事件。
- 只是为了排版临时加的浅色底块。

如果一个结构只有内容单元，没有独立标题、边框和背板关系，应记录为 `titleless-block` 或内容单元。

## 内部内容布局

内部内容布局不是穷举模板库。

它分为三类：

```txt
layoutPrimitive
  基础排布语言

namedPattern
  已经沉淀的命名模式

candidatePattern
  新页面临时记录、待验证的候选模式
```

如果新页面出现无法匹配的排布，不应强行套用下面的命名模式。应先用基础排布语言和 slots 描述，记录为 `candidatePattern`。

## 基础排布语言

### single

单一区域。

### row

横向排列。

### column

纵向排列。

### grid

网格排列。

### split

主次分区。

### stack

堆叠排列。

### overlay

叠加排列。

### list

列表排列。

### table

表格排列。

### chart-with-summary

图表和摘要指标组合。

### media-grid

图片或视频网格。

## 已沉淀命名模式

### hero-plus-three

上方一个横向主区域，下方三列内容块。

适合主图表加三个指标、主摘要加三类统计。

### left-large-right-stack

左侧大区域，右侧上下两个小区域。

适合一个主图或主指标，搭配两个辅助指标。

### single-wide

一个完整横向内容区。

适合单图表、单趋势、单地图。

### three-column

三个等宽竖向内容块。

适合三联指标、三联环形图、三组状态。

### two-by-three-grid

两列三行网格。

适合 6 个同类指标或状态块。

### two-by-two-grid

两列两行网格。

适合 4 个核心 KPI。

### table-list

表头加多行数据。

适合质量、实绩、设备状态等小型表格。

### event-feed

纵向事件流。

适合任务记录、告警记录、日志记录。

## 内容单元

内容单元是侧边面板里最小的复用颗粒。

它不等于完整面板，不能因为有底色或分隔线就升级成独立组件。

### metric-icon

图标、指标名、数字和单位。

适合产量、库存、能耗、完成率等核心指标。

常见变体：

- `horizontal`：图标左、文字和数字右。
- `vertical`：图标上、数字下。
- `compact`：小图标或弱图标，适合密集指标。
- `compare`：带同比、环比或趋势箭头。

### compact-metric

小标题、数值、同比/环比和趋势状态。

适合同一面板内的密集指标组。

### status-cell

状态名称、状态值和状态颜色。

适合设备、质量、仓储、任务状态。

### table-row

表格中的一行。

适合质量、实绩、设备列表。

### event-item

事件或任务流中的单条记录。

适合告警、日志、任务进度。

### legend-item

图例项。

适合图表、环图、趋势线说明。

### chart-slot

图表承载区域。

适合折线图、柱状图、环形图、趋势图。

### media-thumbnail

图片或监控缩略图。

适合监控画面、设备照片、场景截图。

## Screen Builder 使用规则

生成每个面板前，必须先写清楚：

```json
{
  "panelShell": "detached-title",
  "contentLayout": "hero-plus-three",
  "layoutPrimitive": "chart-with-summary",
  "patternStatus": "namedPattern",
  "slots": ["hero", "bottomA", "bottomB", "bottomC"],
  "contentUnits": ["chart-slot", "compact-metric"],
  "semanticRole": "生产指标概览",
  "reason": "上方是主图表，下方是三项指标"
}
```

如果没有这个判断，不能直接进入静态页面实现。

无法匹配命名模式时，应写成：

```json
{
  "panelShell": "embedded-title",
  "contentLayout": "left visual + right vertical stack",
  "layoutPrimitive": "split",
  "patternStatus": "candidatePattern",
  "slots": ["leftVisual", "rightTopMetric", "rightBottomTrend"],
  "contentUnits": ["chart-slot", "metric-icon", "chart-slot"],
  "semanticRole": "质量检测指标概览",
  "reason": "该结构当前只在本页出现，先作为候选布局记录。"
}
```
