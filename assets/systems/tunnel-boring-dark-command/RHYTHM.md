# Rhythm And Detail Language

## Purpose

This file controls density, hierarchy, and small visual details for the tunnel boring command style.

## Information Density

```txt
TopCommandBar: low density
SceneViewport: medium density
LeftToolRail: low density
RightControlStack: medium density
BottomInfoBelt: high density
```

The scene should carry the emotion and spatial understanding. The bottom belt carries most operational data.

## Visual Hierarchy

### Hero

- Tunnel SceneViewport
- Boring machine or active working face
- Progress ruler along tunnel direction

### Supporting

- Bottom data panels
- Right control stack
- Working face badge

### Background

- Tunnel wall texture
- Distant rails, pipes, ducts, and dark environment
- Soft scan lines and weak panel grid

## Detail Vocabulary

Allowed details:

- Angled blue tab headers
- Thin progress ticks
- Tunnel depth marks
- Circular equipment anchors
- Left vertical icon rail
- ON/OFF circular controls
- Green active status dots
- Weak blue glass separators
- Bottom translucent belt

Avoid:

- Random cyberpunk decorations
- Excessive particle effects
- Heavy chart frames
- Large floating cards that block the tunnel
- Bright orange as a general accent
- Decorative gauges unrelated to equipment state

## Spacing

Use compact spacing because this is an engineering control screen.

```txt
micro: 4
compact: 8
inner: 12
section: 16
module: 22
region: 30
```

## Status Language

```txt
Blue/violet: navigation, control, selected tool
Cyan: technical label, ruler, progress detail
Green: active, safe, online, confirmed operation
Amber: attention or threshold warning
Red: fault, emergency, blocking alarm
```

## Composition Rules

- The tunnel direction should guide the viewer from left/front to right/depth or vice versa.
- Bottom panels should sit as one continuous information belt.
- Right controls should align vertically and feel like quick actions.
- Left rail should be small and secondary.
- Do not let data panels fully flatten the immersive scene.

