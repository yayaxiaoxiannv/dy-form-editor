## Why

`@dy-form/components` 包中已定义了 `TPersonSelect` 类型（部门人员选择组件），但在表单编辑器中缺少对应的物料组件支持。这导致用户无法在可视化编辑器中拖拽配置部门人员选择组件，需要通过代码手动编写 Schema，降低了低代码开发效率。

## What Changes

- **新增 BusinessPersonSelect 物料组件**：在编辑器中实现"部门人员选择"组件，支持拖拽到画布使用
- **新增配置面板**：实现部门人员选择组件的属性配置页面（部门配置、模式选择等）
- **新增 Schema 转换逻辑**：在 transformer 中实现 BusinessPersonSelect 与 TPersonSelect 的双向转换
- **注册渲染映射**：在 `@dy-form/components` 中注册 TPersonSelect 类型的渲染器

## Capabilities

### New Capabilities

- `person-select-editor-component`: 编辑器中的部门人员选择物料组件，包含 Behavior 和 Resource 定义
- `person-select-setting-schema`: 部门人员选择组件的配置 Schema（部门编码、选择模式等）
- `person-select-transformer`: Schema 与 DSL 之间的转换逻辑支持
- `person-select-renderer`: 预览服务中的 TPersonSelect 渲染器

### Modified Capabilities

- 

## Impact

- **新增文件**: 
  - `packages/editor/src/materials/BusinessPersonSelect/index.tsx`
  - `packages/editor/src/materials/BusinessPersonSelect/setting.ts`
  - `packages/form-components/src/desktop/components/DPersonSelect.tsx`
- **修改文件**: 
  - `packages/editor/src/transformer/registry.ts` (添加映射)
  - `packages/editor/src/transformer/schema2dsl.ts` (添加转换逻辑)
  - `packages/form-components/src/desktop/registry.ts` (添加渲染器)
  - `packages/form-components/src/desktop/index.ts` (导出组件)
- **影响范围**: 编辑器物料面板、Schema 转换、表单预览
- **兼容性**: 向后兼容，不影响现有组件

## 关键约束

- `$datasource` 固定为 `'GET_PERSONS'`，不可配置
- `deps` 字段为单个部门编码（字符串），使用文本输入框配置
- 人员选择器**只能使用动态数据源**，不支持静态数据配置
- 画布预览复用 Ant Design Select 组件，无特殊标识
