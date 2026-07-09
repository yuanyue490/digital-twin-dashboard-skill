# Code Guide

## Purpose

This guide describes how a frontend page should use the design system.

P0 can be static HTML. P1 may become Vue or React after the screen contract is stable.

## Recommended Structure

```txt
DashboardRoot
├── TopCommandBar
├── SceneViewport
│   ├── SceneBase
│   ├── ProgressRulerLayer
│   ├── EquipmentAnchorLayer
│   ├── LabelLayer
│   └── PopupLayer
├── LeftToolRail
├── RightControlStack
└── BottomInfoBelt
    ├── CameraPreviewPanel
    ├── PersonnelLocationPanel
    ├── ProductionProgressPanel
    ├── SafetyMetricPanel
    └── EquipmentDetectionTable
```

## Implementation Rules

- Use a fixed 1920 x 1080 canvas for large-screen output.
- Scale the canvas as a whole when adapting to the browser window.
- Keep the scene as an image or 3D host, not as a CSS background only.
- Place overlays above SceneBase with normalized coordinates.
- Keep bottom panels translucent.
- Build tool rail and right controls as independent overlay components.
- Do not hard-code business data into component styles.
- Use one icon library per project. For this system, use Lucide.
- Prefer local inline SVG icons or bundled icon components. Do not rely on external CDN for validation pages.

## Asset Rules

Use image assets for:

- SceneBase
- Boring machine or tunnel imagery
- Complex textures
- Camera thumbnail

Use code for:

- Data text
- Lucide icons
- Progress bars
- Status dots
- Tables
- ON/OFF controls
- Labels and leader lines
