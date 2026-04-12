## Why

当前只有表格列的子表单配置支持动态数据源标识，但 `select`、`radio`、`checkbox` 等组件同样需要支持动态数据源功能。需要将这些组件的静态数据配置扩展为同时支持静态和动态两种模式，保持配置一致性。

## What Changes

- **修改** `ColumnAdvancedSetter` 组件：将 `动态数据源接口 (API)` 改名为 `动态数据源标识`
- **新增** `optionSchema` 基础配置：添加 `动态数据源标识` 字段（字符串类型）
- **修改** `select`、`radio`、`checkbox` 组件的 Schema：在基础设置中添加动态数据源标识配置
- **统一** 配置模式：所有支持静态数据配置的组件都支持动态数据源标识

## Capabilities

### New Capabilities

### Modified Capabilities
- `column-advanced-setter`: 弹窗中的字段名称从 `动态数据源接口 (API)` 改为 `动态数据源标识`
- `option-components`: `select`、`radio`、`checkbox` 组件基础配置新增 `$datasource` 字段

## Impact

- **组件**: 修改 `ColumnAdvancedSetter.tsx` 的弹窗标签文字
- **Schema**: 修改 `schemaFactory.ts` 中的 `optionSchema`，在基础设置中添加 `$datasource` 字段
- **数据结构**: 组件配置新增 `$datasource` 字段（向后兼容，不影响现有配置）
