## MODIFIED Requirements

### Requirement: 自定义组件配置 Schema
系统 SHALL 为 `BusinessCustom` 组件提供完整的配置 Schema，与 `TCustomComponent` 类型定义保持一致。

#### Scenario: 配置组件标识
- **WHEN** 用户在属性面板中配置自定义组件
- **THEN** 用户可以设置 `component` 字段作为组件标识

#### Scenario: 配置动态数据源
- **WHEN** 用户需要为自定义组件配置动态数据源
- **THEN** 用户可以设置 `$datasource` 字段指定数据源标识

#### Scenario: 配置静态数据
- **WHEN** 用户需要为自定义组件配置静态数据
- **THEN** 用户可以设置 `datasource` 字段，支持 JSON 格式的数据

#### Scenario: 配置变更事件触发
- **WHEN** 用户需要自定义组件在值变更时触发特定事件
- **THEN** 用户可以设置 `$change` 字段指定事件名称

#### Scenario: 配置校验事件触发
- **WHEN** 用户需要自定义组件在校验时触发特定事件
- **THEN** 用户可以设置 `$valid` 字段指定事件名称

#### Scenario: 配置基础属性
- **WHEN** 用户配置自定义组件的基础属性
- **THEN** 用户可以设置 `title`、`name`、`span`、`layout`、`disabled`、`hidden`、`classNames` 等字段
