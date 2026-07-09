# 图标策略

## 来源判断

本 Figma 节点中有三类图标：

- 顶部时间图标。
- 标题行左侧 24px 小图标。
- 左侧工具栏圆形按钮内图标。
- 事件流中的任务图标。

## 处理规则

通用语义图标可以用开源图标库替换，但当前设计稿里的工具栏按钮和标题图标带有明显质感，已优先使用 Figma MCP 资产。

推荐策略：

```txt
顶部时间图标       downloaded
标题行小图标       downloaded
左侧工具栏按钮     downloaded
事件流图标         downloaded
普通状态图标       Lucide / Tabler
```

## 不可丢失特征

- 工具栏按钮必须保留圆形金属底座、描边、阴影和选中态。
- 标题图标必须为 24px，并和标题文字垂直居中。
- 事件流图标必须和竖向连接线一起出现。
- 不能用无语义几何图形替代设备、车辆、任务或时间图标。

## 当前资产状态

```txt
top-time-icon        downloaded
section-title-icon   downloaded
tool-rail-icons      downloaded
event-feed-icons     downloaded
```
