## ADDED Requirements

### Requirement: optionSchema 基础架构

系统 SHALL 提供 `optionSchema`（`src/materials/schemaFactory.ts`），定义选项类组件共享的配置 Schema。

#### Scenario: 继承 FormElement 基础属性
- **WHEN** 开发者导入 `optionSchema`
- **THEN** 可获得 `formElementSchema` 的全部属性（span、layout、title、name、placeholder、disabled、allowClear、hidden、classNames）

#### Scenario: mode 配置项
- **WHEN** 组件使用 `optionSchema`
- **THEN** SHALL 提供 `mode` 属性，支持单选（single）/多选（multiple）两种模式，默认为单选

#### Scenario: showSearch 配置项
- **WHEN** 组件使用 `optionSchema`
- **THEN** SHALL 提供 `showSearch` 属性，控制是否支持搜索功能

#### Scenario: datasource 配置项
- **WHEN** 组件使用 `optionSchema`
- **THEN** SHALL 提供 `datasource` 属性，使用 `DataSourceSetter` 组件进行可视化配置，数据类型为 `{ label: string, value: string }[]`

#### Scenario: $datasource 配置项
- **WHEN** 组件使用 `optionSchema`
- **THEN** SHALL 提供 `$datasource` 属性，用于配置动态数据源标识，可覆盖静态选项数据

### Requirement: optionSchema 与 DataSourceSetter 集成

系统 SHALL 将 `optionSchema.datasource` 的 `x-component` 设置为 `DataSourceSetter`。

#### Scenario: DataSourceSetter 渲染
- **WHEN** 用户在属性面板中配置 datasource 字段
- **THEN** SHALL 渲染 Designable 内置的 DataSourceSetter 组件

#### Scenario: 选项数据编辑
- **WHEN** 用户使用 DataSourceSetter
- **THEN** SHALL 支持添加、删除、排序选项，每个选项包含 label 和 value 字段

#### Scenario: 数据格式输出
- **WHEN** 用户完成配置
- **THEN** SHALL 输出格式为 `[{ label: string, value: string }]` 的 JSON 数组
