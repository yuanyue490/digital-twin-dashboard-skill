# System Builder 提取记录

## 来源

参考图：

```txt
E:/5.12综合看板修改.png
```

## 参考图分析

- 页面类型：中心场景型大屏，叠加左右内容面板、顶部系统外壳和底部弧形 Dock。
- 主视觉：大型工业厂区鸟瞰数字孪生场景。
- 左侧区域：内容面板组，包含年度目标、生产达标图表、产品分类。
- 右侧区域：内容面板组，包含重点监控、能源消耗、仓储统计。
- 顶部结构：中性标识、导航、主标题、日期时间，属于可复用系统外壳。
- 底部结构：弧形 Dock 和当前页入口，属于可复用系统外壳。
- 面板结构：深蓝半透明容器、亮蓝折线边框、左侧菱形标题标识。
- 字体：参考图未提供明确字体文件，设计系统默认优先使用思源黑体。
- 图标：普通语义图标可使用开源图标库，中性标识和复杂发光图标使用资产。

## 沉淀为设计系统的内容

- 中心厂区场景作为 `SceneViewport`。
- 顶部梯形导航外壳。
- 左右内容面板栈。
- 折线边框面板。
- 带图标指标卡。
- 紧凑三列指标块。
- 监控画面网格。
- 能源三列指标组。
- 仓储摘要加趋势图。
- 产品分类环形图。
- 底部弧形 Dock。
- 字体与图标来源规则。

## 不沉淀为通用规则的内容

- “工业循环经济数字孪生”这个具体项目标题。
- “2026年3月6日”这个具体日期。
- “30000 吨”“42,236”等具体数值。
- “xxxx监控1”等临时监控名称。
- 当前截图中的具体监控画面内容。

## 资产需求清单

以下是最初提取时形成的资产需求。

用户已按该清单补充切图。

实际绑定关系见：

```txt
ASSET_MAP.json
```

```json
[
  {
    "assetName": "neutral-mark",
    "assetType": "neutralMark",
    "purpose": "顶部左侧中性标识",
    "source": "user-provided",
    "required": true,
    "fallback": "临时使用文字或简单几何占位"
  },
  {
    "assetName": "top-navigation-shell",
    "assetType": "svg",
    "purpose": "顶部梯形导航和标题外壳",
    "source": "user-provided",
    "required": true,
    "fallback": "用 CSS 斜切矩形临时代替"
  },
  {
    "assetName": "bottom-arc-dock",
    "assetType": "svg",
    "purpose": "底部弧形当前页 Dock",
    "source": "user-provided",
    "required": true,
    "fallback": "用半透明椭圆和发光线临时代替"
  },
  {
    "assetName": "panel-title-glyph",
    "assetType": "svg",
    "purpose": "面板标题左侧发光菱形装饰",
    "source": "user-provided",
    "required": false,
    "fallback": "用 CSS 菱形和发光阴影临时代替"
  },
  {
    "assetName": "factory-scene",
    "assetType": "image-scene",
    "purpose": "中心厂区鸟瞰场景",
    "source": "user-provided",
    "required": true,
    "fallback": "用 AI 场景图或占位 3D 场景临时代替"
  },
  {
    "assetName": "monitor-thumbnails",
    "assetType": "image",
    "purpose": "重点监控画面缩略图",
    "source": "user-provided",
    "required": false,
    "fallback": "用统一工业车间占位图临时代替"
  }
]
```

## 已接收资产映射

当前已收到以下资产：

| assetName | 文件 | 对应组件 | 放置位置 |
| --- | --- | --- | --- |
| neutral-mark | assets/neutral-mark.png | TopNavigationShell | topShell.leftBrand |
| top-navigation-shell | assets/top-navigation-shell.svg | TopNavigationShell | topShell.background |
| bottom-arc-dock | assets/bottom-arc-dock.svg | BottomArcDock | bottomDock.background |
| panel-title-glyph | assets/panel-title-glyph.svg | AngledPanel | panel.title.leftGlyph |
| factory-scene | assets/factory-scene.png | SceneViewport | sceneViewport.sceneBase |
| monitor-thumbnails | assets/monitor-thumbnails.png | VideoGridPanel | videoGridPanel.thumbnail |

后续 `Screen Builder` 应以 `ASSET_MAP.json` 为准调用资产。

## 不确定项

- 顶部导航、底部 Dock 和标题栏装饰已收到切图，后续需要通过页面还原测试确认视觉贴合度。
- 参考图中的监控画面是否为真实生产图仍需要用户确认。
- 这套系统是否服务于中性标识方中性标识项目，还是只作为工业循环经济风格参考，需要用户确认。

## 当前成熟度

```txt
draft
```

这套系统已具备后续 Screen Builder 测试条件。

虽然核心资产已经补齐，但还没有经过页面还原验证，所以暂不标记为 stable。

