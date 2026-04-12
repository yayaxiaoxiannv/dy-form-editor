## Why

当前 BusinessTable 的列配置中，当子表单类型为 `select`/`checkbox`/`radio` 时，选项配置 (`datasource` 和 `$datasource`) 直接嵌入在列配置面板中，导致界面拥挤、可维护性差。需要通过弹窗设置器模式将高级配置分离，提升用户体验和代码可维护性。

## What Changes

- **新增** `ColumnAdvancedSetter` 组件：单一属性的弹窗设置器，用于配置子表单的数据源
- **修改** `tableSchema`：恢复为 `ArrayItems` 列表模式，嵌入高级配置弹窗按钮
- **新增** 联动显示逻辑：通过 `x-reactions` 实现条件显示（仅在 `type` 为 `select`/`radio`/`checkbox` 时显示配置按钮）
- **修改** 数据结构：高级配置数据存储在列配置的 `advancedProps` 字段下
- **新增** 全局组件注册：在 `builder.tsx` 中注册 `ColumnAdvancedSetter`

## Capabilities

### New Capabilities
- `column-advanced-setter`: 弹窗式列高级配置设置器，支持动态数据源接口和静态选项列表配置

### Modified Capabilities
- `business-table`: 列配置结构变更，新增 `advancedProps` 字段用于存储子表单数据源配置

## Impact

- **组件**: 新增 `src/components/setters/ColumnAdvancedSetter.tsx`
- **Schema**: 修改 `src/materials/schemaFactory.ts` 中的 `tableSchema`
- **注册**: 修改 `src/routes/builder.tsx` 中的全局组件注册
- **数据结构**: 列配置新增 `advancedProps` 字段（向后兼容，不影响现有功能）
