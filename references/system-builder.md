# System Builder 参考

当目标是创建或更新一套可复用的大屏设计系统时，使用 System Builder。

## 输入

可以接受：

- 参考图，
- Figma 或 Paper 设计稿，
- 截图，
- 视觉风格描述，
- 行业场景说明，
- 需要修订的已有设计系统。

## 处理流程

1. 识别根画布、视觉区域、主场景、面板、顶部栏、底部 Dock、覆盖层和候选资产。
2. 提取视觉身份，而不只是提取颜色：包括气质、密度、节奏、发光、边界、场景视角和信息层级。
3. 识别决定风格辨识度的设计指纹。
4. 区分可复用结构和单页业务内容。
5. 对复杂主场景、地图纹理、标题皮肤、面板外壳、类似企业标识的图形和高精度装饰，优先记录为资产需求。
6. 对真实主体名称、企业标识、水印、项目编号和可识别标签先做脱敏，除非用户明确要求保留。
7. 对高风险组件先做组件展示页或局部样张验证，再把它当成稳定能力。
8. 创建 `SYSTEM.json`，记录成熟度、入口文件、适用场景、已知缺口和最近验证日期。

## 设计系统文件

尽量创建或更新这些文件：

```txt
SYSTEM.json
DESIGN.md
TOKENS.json
COMPONENTS.json
CHARTS.json
SCENE.json
LAYOUT.json
ASSET_MAP.json
COMPONENT_SHOWCASE.html
assets/
```

`SYSTEM.json` 是设计系统入口。使用统一字段：`schemaVersion`、`name`、`displayName`、`version`、`maturity`、`recommendedFor`、`entrypoints`、`optionalReferences`、`knownGaps` 和 `lastValidated`。

## DESIGN.md 应包含

- 系统气质和适用场景。
- 色彩角色和大致占比。
- 标题、正文、数字、单位的字体层级。
- 面板、边框、发光、阴影和透明度规则。
- 图表风格和数据密度。
- 图标风格和语义映射。
- 主场景风格和覆盖层规则。
- 视觉节奏和间距原则。
- 少量关键正反例。

不要在 `DESIGN.md` 里写具体页面的固定布局，也不要写 Screen Builder 的执行步骤。

## 设计指纹

记录这些有辨识度的结构：

- 顶部标题框，
- 顶部横梁，
- 顶部菜单按钮，
- 面板标题装饰，
- 模块标题条，
- 斜切指标条，
- 地图边界光，
- 地图节点图标，
- 场景标签弹窗，
- 底部 Dock，
- 工具栏。

每个设计指纹要记录用途、结构、可变槽位、不可丢失的视觉特征和还原状态：

```txt
restored | approximate | extract-needed | ask-user
```

## 资产处理

资产状态使用：

```txt
exported | extract-needed | code-renderable | ask-user | blocked
```

新建或更新资产映射时使用上面的统一状态。读取旧系统时，把 `accepted`、`provided`、`downloaded` 视为 `exported`，把 `missing` 视为 `ask-user`，并在下一次维护时完成迁移。

不要把缺失资产或占位资产说成最终资产。页面可以继续作为结构预览，但缺口必须保留在 `ASSET_MAP.json`、`asset-list.md` 或 `quality-check.md` 中。
