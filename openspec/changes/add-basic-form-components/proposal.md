## Why

当前表单编辑器缺少 3 种基础组件（number、textArea、switch），导致用户无法在表单中使用这些常用控件。需要补充这些组件以完善表单编辑器的功能。

## What Changes

- 新增 `BusinessNumberInput` 组件（数字输入）
- 新增 `BusinessTextArea` 组件（多行文本）
- 新增 `BusinessSwitch` 组件（开关）
- 每个组件包含：组件实现、配置 schema、设计器注册、预览支持
- 采用独立的 `setting.ts` 文件管理每个组件的配置

## Capabilities

### New Capabilities

- `business-number-input`: 数字输入组件，支持最小值、最大值等配置
- `business-text-area`: 多行文本输入组件，支持行数配置
- `business-switch`: 开关组件，支持布尔值切换

### Modified Capabilities

<!-- 不涉及规范级别的变更 -->

## Impact

- **新增文件**:
  - `packages/editor/src/materials/BusinessNumberInput/` (含 index.tsx, setting.ts)
  - `packages/editor/src/materials/BusinessTextArea/` (含 index.tsx, setting.ts)
  - `packages/editor/src/materials/BusinessSwitch/` (含 index.tsx, setting.ts)
- **修改文件**:
  - `packages/editor/src/materials/schemaFactory.ts` - 导出新组件的 schema
  - `packages/editor/src/routes/builder.tsx` - 注册新组件到设计器
  - `packages/editor/src/components/PreviewWidget.tsx` - 添加预览支持
  - `packages/editor/src/transformer/registry.ts` - 确认类型映射（已完成）
