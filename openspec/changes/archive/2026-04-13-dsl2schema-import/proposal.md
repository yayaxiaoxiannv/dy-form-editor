## Why

目前表单编辑器已实现 `schema2dsl.ts` 将设计器节点转换为业务 DSL 的导出功能，但缺少逆向转换能力。用户需要一种方式将现有的表单 DSL/Schema 导入到编辑器中进行可视化编辑，实现表单配置的完整导入/导出闭环。

## What Changes

- **新增 `dsl2schema.ts` 转换器**：实现从业务 DSL 数组逆向转换为 Designable TreeNode 的功能
- **新增 `useImportDSL` Hook**：在编辑器中提供 DSL 导入的交互逻辑
- **扩展 SchemaToolbar 组件**：在工具栏添加"导入 DSL"按钮和弹窗
- **完善导入错误处理**：支持 DSL 格式校验和错误提示

## Capabilities

### New Capabilities

- `dsl-to-schema-transformer`: 实现从业务 DSL 逆向转换为 Designable TreeNode 的核心逻辑
- `dsl-import-ui`: 在编辑器工具栏提供 DSL 导入的用户界面和交互

### Modified Capabilities

- 无（现有能力扩展，不修改已有规范）

## Impact

- **新增文件**：`packages/editor/src/transformer/dsl2schema.ts` - 核心转换逻辑
- **修改文件**：`packages/editor/src/components/SchemaToolbar.tsx` - 添加导入 DSL UI
- **依赖关系**：依赖 `@designable/formily-transformer` 的 `transformToTreeNode` 工具
- **类型依赖**：依赖 `@dy-form/components` 导出的 DSL 类型定义
