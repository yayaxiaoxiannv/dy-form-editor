## ADDED Requirements

### Requirement: BusinessPersonSelect 配置 Schema

系统 SHALL 为 BusinessPersonSelect 组件定义配置 Schema，仅包含基础设置分组（不包含静态数据配置）。Schema SHALL 使用 Formily JSON Schema 规范，支持在 Designable 配置面板中渲染。

#### Scenario: 基础设置分组配置
- **WHEN** 用户展开"基础设置"配置分组
- **THEN** 用户 SHALL 能够配置 title、name、span、layout、disabled、hidden、mode、deps 等属性

#### Scenario: 部门编码配置
- **WHEN** 用户在配置面板中输入 deps 字段
- **THEN** 系统 SHALL 保存部门编码值，用于后续人员数据加载

#### Scenario: 选择模式配置
- **WHEN** 用户在配置面板中选择 mode 为 single 或 multiple
- **THEN** 系统 SHALL 保存选择模式配置，影响组件的值类型（string | string[]）

### Requirement: 配置 Schema 不复用 optionSchema

BusinessPersonSelect 的配置 Schema SHALL 仅复用 schemaFactory 中的 formElementSchema，**不包含** optionSchema 的 dataGroup（静态数据配置），因为人员选择器只能使用动态数据源。

#### Scenario: 复用基础配置
- **WHEN** BusinessPersonSelect 使用 formElementSchema
- **THEN** 组件 SHALL 继承基础属性（title、name、span、layout、disabled、hidden）

#### Scenario: 不包含静态数据配置
- **WHEN** 用户查看配置面板
- **THEN** 用户 SHALL **看不到**"静态数据配置"分组，避免误用
