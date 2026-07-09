# 图标策略

## 基本原则

通用语义图标优先使用开源图标库，不为每个普通图标要求用户切图。

建议优先级：

```txt
Iconify -> Tabler Icons -> Remix Icon -> Lucide
```

## 可用开源替代

- 菜单：`menu-2`、`apps`
- 时间：`clock`
- 天气：`sun`
- 定位：`map-pin`
- 城市地图：`map-2`
- 区域：`layout-grid`
- 无人机：优先 `Iconify` 中的 drone/uav 相关图标
- 用户：`user`、`users`
- 企业：`building`
- 订单：`file-text`、`clipboard-list`
- 巡检：`route`、`shield-check`
- 配送：`truck`、`send`
- 安全：`shield`、`alert-triangle`
- 气体：`flame`、`droplet`、`wind`

## 需要资产处理

以下图标不建议强行用开源库替代：

- 顶部左侧中性标识占位和弧形装饰。
- 面板标题左侧绿色叶片/火焰图标。
- 地图上的三维绿色柱体。
- 地图选中弹窗外框。
- 业务中有专利或中性标识含义的专用图形。

## 生成规则

`Screen Builder` 生成页面时：

- 先按语义从开源图标库找替代。
- 找不到准确图标时，选择相近语义，不使用无意义几何块。
- 特殊装饰图标必须进入资产需求清单。
- 图标颜色继承绿色科技风，不混入蓝色装甲风。

