# 图标策略

## 选择

这套设计系统统一使用：

```txt
Lucide
```

选择原因：

- 线性图标风格适合深色工业大屏。
- 24 x 24 网格，视觉一致性较好。
- SVG 可以直接使用 `currentColor` 继承颜色。
- 图标数量足够覆盖仓储、设备、告警、设置、数据等常见场景。
- 开源协议为 ISC，适合本地项目使用。

## 使用方式

优先使用本地 inline SVG。

不要在静态验证页里直接依赖外部 CDN。

原因：

- 国内网络环境下外部 CDN 不稳定。
- 大屏项目交付时更适合本地可控资产。
- 避免图标加载失败导致菜单空白。

## 项目规则

一套设计系统只使用一个图标库。

本系统不要混用：

- Lucide
- Heroicons
- Phosphor
- Tabler
- Remix Icon

如果未来切换图标库，需要整体替换，不要局部混搭。

## 尺寸规则

```txt
工具栏图标：20-22px
面板标题图标：16-18px
状态图标：14-16px
弹窗操作图标：16px
```

## 线条规则

```txt
stroke-width: 2
stroke-linecap: round
stroke-linejoin: round
fill: none
```

## 颜色规则

```txt
默认：继承当前文字颜色
激活：#70D8FF 或 #20F28A
告警：#F4A93B
禁用：rgba(168, 184, 209, 0.42)
```

## 当前建议映射

```txt
总览：LayoutDashboard
仓库 / 库区：Warehouse
货物 / 托盘：Boxes
AGV / 自动设备：Bot
车辆 / 运输：Truck
输送线 / 流转：Route 或 Workflow
月台 / 门区：PanelTop
告警：Bell 或 TriangleAlert
设置：Settings
```

## 版权记录

Lucide 官方说明其图标为轻量 SVG，支持自定义颜色、尺寸和线宽，并以 ISC License 发布。

使用本地图标时，需要在项目文档中保留这个来源说明。

