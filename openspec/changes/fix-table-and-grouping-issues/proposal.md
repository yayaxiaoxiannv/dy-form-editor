## Why

当前表单编辑器的配置面板存在 5 个关键问题：分组名称不显示、BusinessTable 列配置未正确渲染、BusinessSelect/Radio 分组失效、配置修改后画布无法实时更新、以及 Table 列配置空间受限无法配置复杂子表单。这些问题严重影响用户体验和编辑效率。

## What Changes

- **修复分组组件名称**：将 `Collapse.Item` 改为 `CollapseItem`，使分组标题正确显示
- **修复 BusinessTable Behavior 名称**：将 `name: 'ArrayTableSource'` 改为 `name: 'BusinessTable'`，建立正确的响应式绑定
- **添加 ArrayItems.Item 包装器**：为 datasource 数组项添加 `'x-component': 'ArrayItems.Item'`，确保 Formily 能追踪子项变更
- **修复 Table 组件 key 更新逻辑**：使用 `JSON.stringify(columns)` 替代简单的长度计算，确保列内容变更时触发重渲染
- **新增 TableColumnSetter 自定义设置器**：实现弹窗式列配置界面，提供宽敞的配置空间支持复杂子表单配置

## Capabilities

### New Capabilities

- `table-column-setter`: 自定义表格列配置弹窗设置器，支持在 Modal 中配置列属性、控件类型和子表单选项

### Modified Capabilities

- `business-table`: BusinessTable 组件的 Behavior 名称和实时更新逻辑修复
- `business-select`: BusinessSelect 的 ArrayItems.Item 包装器和实时更新修复
- `business-radio`: BusinessRadio 的分组组件名称和 ArrayItems.Item 包装器修复
- `business-checkbox`: BusinessCheckbox 的分组组件名称和 ArrayItems.Item 包装器修复

## Impact

- **受影响组件**: `packages/editor/src/materials/BusinessTable/index.tsx`、`BusinessSelect/index.tsx`、`BusinessRadio/index.tsx`、`BusinessCheckbox/index.tsx`
- **新增文件**: `packages/editor/src/components/setters/TableColumnSetter.tsx`
- **配置 Schema 变更**: `schemaFactory.ts` 中的 `tableSchema.columns` 使用自定义设置器
- **注册表更新**: `builder.tsx` 中注册自定义 TableColumnSetter 组件
