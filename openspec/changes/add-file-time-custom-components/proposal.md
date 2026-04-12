## Why

当前表单编辑器缺少 3 种组件（文件上传、时间选择器、自定义组件），导致用户无法在表单中使用这些功能。需要补充这些组件以完善表单编辑器的功能覆盖。

## What Changes

- 新增 `BusinessFileUpload` 组件（文件上传）
- 新增 `BusinessTime` 组件（时间选择器）
- 新增 `BusinessCustom` 组件（自定义组件）
- 每个组件包含：组件实现、配置 schema、设计器注册、预览支持
- 采用独立的 `setting.ts` 文件管理每个组件的配置

## Capabilities

### New Capabilities

- `business-file-upload`: 文件上传组件，支持多种文件类型、多文件上传、最大数量限制
- `business-time`: 时间选择器组件，支持时间格式配置
- `business-custom`: 自定义组件，支持动态组件选择和配置

### Modified Capabilities

<!-- 不涉及规范级别的变更 -->

## Impact

- **新增文件**:
  - `packages/editor/src/materials/BusinessFileUpload/` (含 index.tsx, setting.ts, styles.css)
  - `packages/editor/src/materials/BusinessTime/` (含 index.tsx, setting.ts, styles.css)
  - `packages/editor/src/materials/BusinessCustom/` (含 index.tsx, setting.ts, styles.css)
- **修改文件**:
  - `packages/editor/src/routes/builder.tsx` - 注册新组件到设计器
  - `packages/editor/src/components/PreviewWidget.tsx` - 添加预览支持
  - `packages/editor/src/transformer/registry.ts` - 确认类型映射（已存在）
