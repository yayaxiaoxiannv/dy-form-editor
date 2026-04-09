## ADDED Requirements

### Requirement: Schema Factory 基础架构

系统 SHALL 提供 Schema Factory 模块 (`src/materials/schemaFactory.ts`)，通过 TypeScript 对象展开模拟接口继承，将配置接口映射为 Designable 所需的 JSON Schema 片段。

#### Scenario: 定义 Layout 层 Schema
- **WHEN** 开发者导入 `layoutSchema`
- **THEN** 可获得 `span` 和 `layout` 两个基础配置项的 JSON Schema 定义

#### Scenario: 定义 FormElement 层 Schema
- **WHEN** 开发者导入 `formElementSchema`
- **THEN** 可获得包含 `layoutSchema` 全部配置项，以及 `title`、`name`、`placeholder`、`disabled`、`allowClear`、`hidden`、`classNames` 等表单元素通用配置项

#### Scenario: 定义 Text 层 Schema
- **WHEN** 开发者导入 `textSchema`
- **THEN** 可获得包含 `formElementSchema` 全部配置项，以及 `prefix`、`suffix`、`$change`、`$valid` 等文本输入特有配置项

### Requirement: Schema 组合机制

系统 SHALL 支持通过对象展开 (`...`) 组合多个 Schema 片段，形成完整的组件配置 Schema。

#### Scenario: 在组件 Behavior 中使用 Schema 组合
- **WHEN** 组件的 `designerProps.propsSchema.properties` 使用 `{ ...textSchema }`
- **THEN** Designable 属性面板 SHALL 渲染出 Text 层定义的所有配置项

#### Scenario: Schema 类型安全
- **WHEN** 开发者使用 Schema Factory
- **THEN** TypeScript 编译器 SHALL 检查配置项的类型正确性
