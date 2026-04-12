## Why

当前表单编辑器的"静态数据配置"和"数据列配置"弹窗中，表单字段的布局存在对齐问题：label 与 label 不对齐，输入框与输入框不对齐。这影响了用户体验和界面的专业性。此变更旨在统一这些配置弹窗内的表单布局风格，使其更加整洁、一致。

## What Changes

- 修改 `ColumnAdvancedSetter.tsx` 中的静态选项列表布局，使用表格或网格系统实现 label 和输入框的对齐
- 修改 `TableColumnSetter.tsx` 中的选项数据配置弹窗，统一与静态数据配置相同的对齐风格
- 确保两个配置组件的视觉风格保持一致

## Capabilities

### New Capabilities

无新增能力，仅改进现有 UI 组件的视觉一致性。

### Modified Capabilities

无规范层面的变更，仅实现细节优化。

## Impact

- ** affected files**: 
  - `packages/editor/src/components/setters/ColumnAdvancedSetter.tsx`
  - `packages/editor/src/components/setters/TableColumnSetter.tsx`
- **Dependencies**: Ant Design, Formily
- **Breaking Changes**: 无
