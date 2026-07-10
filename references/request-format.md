# 请求和页面规划格式

## 最小用户请求

如果用户没有提供 JSON，就从自然语言中推断：

```json
{
  "schemaVersion": "1.0",
  "designSystem": "pending-confirmation",
  "scenario": "smart-park",
  "pageTitle": "园区综合运行态势",
  "outputModes": ["screen-plan", "html", "mock-data", "asset-list", "quality-check", "screenshot"],
  "prototypePolicy": "pending-confirmation",
  "assetPolicy": "pending-confirmation",
  "layoutPattern": "auto",
  "modules": {
    "leftPanel": ["运行总览", "能耗趋势"],
    "rightPanel": ["告警事件", "设备状态"]
  }
}
```

## 页面需求字段

结构化输入可使用这些字段：

- `designSystem`：已有设计系统目录；如果用户未指定，先记为 `pending-confirmation`，只能用于推荐候选风格，不能直接生成最终页面。
- `scenario`：行业或业务场景。
- `pageTitle`：大屏标题。
- `outputModes`：`prompt`、`screen-plan`、`html`、`asset-list`、`mock-data`、`quality-check`、`screenshot` 或 `design-system`。
- `prototypePolicy`：用户提供原型、截图或参考页面时使用；`strict-structure` 表示严格保留结构只换视觉，`allow-restructure` 表示允许重新组织布局，未确认时写 `pending-confirmation`。
- `assetPolicy`：关键资产缺失时使用；`structure-preview` 表示先做结构预览，`wait-for-assets` 表示等待用户补充资产，未确认时写 `pending-confirmation`。
- `layoutPattern`：`center-dominant-with-side-panels`、`full-map-overlay`、`top-bottom-analysis`、`three-column-command`、`dashboard-grid`、`split-scene-data` 或 `auto`。
- `layoutFamily`：`classic-two-side`、`single-side`、`dashboard-grid` 或 `auto`。
- `centerScene`：中心场景的模式、类型、对象、重点和覆盖层。
- `mainVisual`：非中心场景的主视觉，例如地图、平面图、图表网格、图片或无。
- `modules`：按区域分组的模块名称。
- `popup`：弹窗类型和字段。
- `dataHints`：建议数据字段。
- `constraints`：用户指定限制。

## Screen Plan 骨架

```json
{
  "schemaVersion": "1.0",
  "designSystem": {
    "name": "",
    "source": ""
  },
  "page": {
    "title": "",
    "canvas": {
      "width": 1920,
      "height": 1080
    }
  },
  "layout": {
    "pattern": "",
    "reason": ""
  },
  "regions": {},
  "modules": [],
  "requiredDesignFingerprints": [],
  "componentMatches": [],
  "componentGaps": [],
  "assetGaps": [],
  "qualityFocus": [],
  "generationGate": {
    "status": "Pass | Needs revision | Fail",
    "notes": []
  },
  "confirmationLog": []
}
```

这是和内置检查脚本兼容的最小结构。完整约束见 `references/screen-plan.schema.json`。
