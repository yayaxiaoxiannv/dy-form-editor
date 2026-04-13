## Why

当前表单编辑器的 BusinessTable 组件在配置数据列时，修改列的字段名（name）或列名称（title）后，画布预览不会实时同步渲染更新。这导致用户无法即时看到配置效果，需要刷新或重新选择组件才能看到变化，严重影响编辑体验。参考 BusinessSelect 的动态数据源实现方式（使用 `$datasource` 标识 + observer 响应式机制），可以解决此问题。

## What Changes

- **修复 BusinessTable 列配置响应式更新**：修改 BusinessTable 组件，使其能够响应列配置（columns）的变化并实时重新渲染画布预览
- **引入 key 机制强制更新**：为 Table 组件添加基于 columns 配置的 key 属性，当列配置变化时触发组件重新渲染
- **统一动态数据源模式**：借鉴 BusinessSelect 的实现模式，为 table 的 columns 配置添加响应式支持

## Capabilities

### New Capabilities

- `table-column-reactive`: 表格列配置的响应式更新能力，使列字段修改后能实时同步到画布预览

### Modified Capabilities

- 

## Impact

- **修改文件**: `packages/editor/src/materials/BusinessTable/index.tsx`
- **影响范围**: 仅影响 BusinessTable 组件的画布预览渲染逻辑，不影响 Schema 配置和表单提交
- **依赖**: 依赖 Formily 的 observer 机制和 Designable 的节点更新机制
- **兼容性**: 向后兼容，现有表格配置无需迁移
