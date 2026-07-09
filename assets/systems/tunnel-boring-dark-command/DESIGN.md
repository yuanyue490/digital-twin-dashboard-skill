# Tunnel Boring Dark Command

## Purpose

`tunnel-boring-dark-command` is a digital twin dashboard design system for tunnel boring, underground construction, pipe gallery construction, mining roadway, and linear infrastructure control screens.

It is extracted from a reference image of a spatiotemporal boring control platform.

## Intended Use

Use this design system for:

- Tunnel boring control
- Shield machine progress monitoring
- Underground construction safety monitoring
- Pipe gallery construction progress
- Mining roadway operation monitoring
- Long linear asset operation command screens

Do not use this system for:

- Generic enterprise dashboards
- Office building management screens
- Bright city-map overview screens
- Mobile-first management systems
- Dense CRUD or admin pages

## Visual Direction

The screen should feel like an underground engineering command interface.

Core traits:

- Fixed 1920 x 1080 large-screen canvas
- Dark graphite and deep navy base
- Large immersive 3D tunnel or excavation scene
- Low-light underground atmosphere
- Blue-violet navigation and control glow
- Green active/safe operation highlights
- Pale cyan progress rulers and technical labels
- Semi-transparent bottom information belt
- Slim vertical tool rail on the left
- Floating equipment control stack on the right

## Layout Principle

This design system uses a `single-side` layout family from the layout reference.

The default project pattern is:

```txt
Top command bar
Immersive SceneViewport
Left tool rail
Right control stack
Bottom information belt
```

The scene is the dominant surface. Panels should feel attached to the scene rather than boxed around it.

Do not convert this system into a classic two-side dashboard unless the user explicitly asks for a denser command-center layout.

## SceneViewport Principle

The main scene is not a decorative background.

It is a SceneViewport for a linear underground asset.

P0 uses `image-scene` mode:

```txt
SceneBase = AI-generated or exported tunnel/boring scene image
Overlay layers = progress ruler, equipment anchors, labels, highlights, and popups
```

Future runtime modes may use Three.js, Cesium, Unity WebGL, Unreal pixel streaming, or a project-specific tunneling engine.

## Variable Rules

Can change per page:

- Project name
- Tunnel or working face name
- Scene object type
- Boring machine or equipment type
- Progress distance and ruler scale
- Bottom panel modules
- Right-side control items
- Safety metrics
- Personnel and equipment data
- Popup fields

Should remain stable:

- Dark underground visual language
- Single-side immersive layout family
- Top command bar
- Left vertical tool rail
- Right floating control stack
- Bottom information belt
- Blue-violet control glow
- Green active/safe status language
- Progress ruler and tunnel-depth visual language

## Asset Strategy

Complex visuals should be assets, not simulated with many divs.

Asset-first:

- Tunnel scene image
- Boring or shield machine visual
- Underground wall texture
- Rail, pipe, duct, conveyor, or cable visuals
- Tool rail icons
- Circular equipment dial
- Control button graphics

Code-first:

- Text
- Navigation tabs
- Progress ruler
- Data panels
- Metric rows
- Tables
- Status dots
- On/off labels
- Scene labels and leader lines

## Icon Strategy

This design system uses Lucide as its single icon library.

Icons should be local inline SVG or bundled project assets. Do not depend on an external CDN in generated validation pages.

See:

```txt
ICONS.md
```
