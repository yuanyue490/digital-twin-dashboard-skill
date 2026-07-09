# 请求和页面规划格式

## 最小用户请求

如果用户没有提供 JSON，就从自然语言中推断：

```json
{
  "designSystem": "auto",
  "scenario": "smart-park",
  "pageTitle": "园区综合运行态势",
  "outputModes": ["code-plan", "asset-list", "mock-data", "quality-check"],
  "layoutPattern": "auto",
  "modules": {
    "leftPanel": ["运行总览", "能耗趋势"],
    "rightPanel": ["告警事件", "设备状态"]
  }
}
```

## 页面需求字段

结构化输入可使用这些字段：

- `designSystem`：已有设计系统目录，或 `auto`。
- `scenario`：行业或业务场景。
- `pageTitle`：大屏标题。
- `outputModes`：`prompt`、`code-plan`、`asset-list`、`mock-data`、`quality-check`。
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
  }
}
```

这是和内置检查脚本兼容的最小结构。
