## Why

在 BusinessInput 完成后，我们需要继续实现选项类组件（下拉选择、单选框）。这类组件的共性是需要配置选项数据源（datasource）。本变更通过扩展 Schema Factory，添加 `optionSchema` 来统一管理选项类组件的配置，并使用 Designable 内置的 `DataSourceSetter` 提供可视化的数据源编辑器。

## What Changes

- **扩展** `src/materials/schemaFactory.ts`：添加 `optionSchema`，包含选项类组件共享的配置（mode、showSearch、datasource 等）
- **新增** `src/materials/BusinessSelect/index.tsx`：下拉选择组件，支持单选/多选、搜索、静态/动态数据源
- **新增** `src/materials/BusinessRadio/index.tsx`：单选框组件，基于 optionSchema 但收敛不适用的属性
- **修改** `src/routes/builder.tsx`：注册 BusinessSelect 和 BusinessRadio 组件

## Capabilities

### New Capabilities
- `option-schema`: 选项类组件共享的 Schema 定义，包含 datasource、mode、showSearch 等配置
- `business-select`: 下拉选择业务组件，支持单选/多选模式、搜索、数据源配置
- `business-radio`: 单选框业务组件，基于 optionSchema 但隐藏不适用属性

### Modified Capabilities
<!-- 无现有能力修改 -->

## Impact

- **代码影响**：新增 BusinessSelect、BusinessRadio 组件，扩展 schemaFactory
- **架构影响**：引入 `DataSourceSetter` 作为选项数据的可视化配置器，为后续 Checkbox 等组件提供统一模式
- **依赖影响**：使用 `@designable/react-settings-form` 内置的 `DataSourceSetter`，无需额外安装依赖
- **数据结构**：选项数据采用 `{ label: string, value: string }` KV 数组格式
