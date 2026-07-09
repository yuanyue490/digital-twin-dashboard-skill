# Prompt Guide

## Purpose

Use this guide when generating an AI scene image or visual prompt from this design system.

The prompt should create the SceneBase. UI text, data labels, panels, and controls should usually be added by code or design tooling, not baked into the scene image.

## Scene Prompt Structure

Use this order:

```txt
1. Project scenario
2. Tunnel or underground scene type
3. Main equipment
4. Camera and composition
5. Lighting and atmosphere
6. Technical details
7. Reserved UI areas
8. Negative prompt
```

## Base Prompt Template

```txt
An immersive underground tunnel boring digital twin scene for a large command dashboard, oblique top-down linear perspective, dark graphite tunnel wall, long excavation corridor, tunnel boring machine and support equipment, rails or pipe ducts along the tunnel direction, blue work lights, green active working face glow, cyan technical progress markers, realistic industrial 3D rendering, high detail, clean composition, enough empty space for top navigation, right floating controls, left vertical tool rail, and bottom translucent data panels.
```

## Negative Prompt

```txt
no readable UI text, no random city skyline, no fantasy sci-fi spaceship, no cartoon style, no bright daylight, no crowded labels, no exaggerated neon, no decorative cyberpunk clutter, no people as main subject, no company mark, no watermark
```

## Scene Variants

### Tunnel Boring

Focus on:

- Boring machine or shield equipment
- Excavation face
- Linear progress ruler
- Green active working zone

### Pipe Gallery Construction

Focus on:

- Pipe gallery corridor
- Cable trays and ducts
- Inspection vehicle or maintenance platform
- Section markers

### Mining Roadway

Focus on:

- Rough underground roadway
- Ventilation duct
- Safety sensors
- Rail or conveyor belt

## Prompt Rules

- Do not generate UI panels inside the scene unless explicitly needed.
- Keep the scene dark but readable.
- Leave bottom area visually calm enough for overlays.
- Use green glow only for active working or safe online status.
- Use blue/cyan for technical markings and depth cues.

