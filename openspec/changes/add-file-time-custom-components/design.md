## Context

当前表单编辑器已有 11 个基础组件，但缺少 3 个重要组件：
- 文件上传（BusinessFileUpload）- 用于图片、视频、文档等文件上传场景
- 时间选择器（BusinessTime）- 用于时间选择场景（与日期选择器配合使用）
- 自定义组件（BusinessCustom）- 用于扩展和集成第三方组件

这些组件在复杂表单场景中非常常见，需要补充以完善表单编辑器的功能。

## Goals / Non-Goals

**Goals:**
- 实现 3 个组件，每个组件包含完整的 Designable 集成
- 采用独立的 `setting.ts` 文件管理组件配置 schema
- 组件在设计器中可拖拽、可配置、可预览
- 支持 DSL 转换（schema2dsl.ts）

**Non-Goals:**
- 不涉及 Transfer 组件（较复杂，单独实现）
- 不修改现有组件的行为
- 不改变设计器的核心架构

## Decisions

### 1. 组件文件结构

**决策**: 每个组件采用以下结构：
```
materials/BusinessXXX/
├── index.tsx    // 组件实现、Behavior、Resource
└── setting.ts   // 组件配置 schema
```

**理由**: 与现有组件保持一致，便于维护。

### 2. 组件实现模式

**决策**: 遵循现有组件的实现模式：
- 使用 `DnFC<T>` 类型定义组件
- 使用 `observer` 包裹支持响应式（如需要）
- 导出 `Behavior`（行为定义）和 `Resource`（资源定义）

**理由**: 与 Designable 框架深度集成，保持代码风格一致性。

### 3. Schema 配置策略

**决策**: 
- `BusinessFileUpload`: 复用 `formElementSchema`，添加 `multiple`, `accept`, `maxCount` 配置
- `BusinessTime`: 复用 `formElementSchema`，添加 `format`, `allowClear` 配置
- `BusinessCustom`: 复用 `formElementSchema`，添加 `component`, `datasource`, `$datasource` 配置

**理由**: 避免重复代码，保持配置结构一致性。

### 4. 设计器注册

**决策**: 在 `builder.tsx` 中：
- 导入新组件
- 添加到 `Designer` 的 `sources`（资源面板）
- 添加到 `ComponentTreeWidget` 的 `components`（画布区域）

**理由**: 与现有组件注册方式一致。

## Risks / Trade-offs

- **[风险]**: `BusinessCustom` 组件的灵活性可能导致配置复杂
  - **缓解**: 提供清晰的配置说明和默认值

- **[风险]**: 文件上传组件的后端集成不在范围内
  - **缓解**: 前端只提供 UI 和配置，后端逻辑由用户自己实现

- **[风险]**: 预览组件可能遗漏
  - **缓解**: 同步更新 `PreviewWidget.tsx`

## Migration Plan

1. 创建组件目录和文件
2. 实现组件核心逻辑
3. 编写配置 schema
4. 注册到设计器
5. 添加预览支持
6. 验证 DSL 转换

## Open Questions

无
