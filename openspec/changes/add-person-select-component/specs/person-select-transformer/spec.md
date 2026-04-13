## ADDED Requirements

### Requirement: schema2dsl 支持 personSelect 类型转换

系统 SHALL 在 schema2dsl 转换器中支持将 BusinessPersonSelect 组件的设计器节点转换为 TPersonSelect DSL 类型。转换 SHALL 提取 deps、$datasource 等业务属性。

#### Scenario: 转换 BusinessPersonSelect 节点
- **WHEN** schema2dsl 处理 componentName 为 BusinessPersonSelect 的节点
- **THEN** 系统 SHALL 生成 type 为 personSelect 的 DSL 对象

#### Scenario: 提取部门编码属性
- **WHEN** BusinessPersonSelect 节点的 props 中包含 deps 属性
- **THEN** 生成的 TPersonSelect DSL SHALL 包含 deps 字段

#### Scenario: 设置数据源标识
- **WHEN** 转换 BusinessPersonSelect 组件
- **THEN** 生成的 TPersonSelect DSL SHALL 自动设置 $datasource 为 'GET_PERSONS'

#### Scenario: 提取选择模式
- **WHEN** BusinessPersonSelect 节点的 props 中包含 mode 属性
- **THEN** 生成的 TPersonSelect DSL SHALL 包含 mode 字段（single 或 multiple）

### Requirement: dsl2schema 支持 personSelect 类型转换

系统 SHALL 在 dsl2schema 转换器中支持将 TPersonSelect DSL 类型转换为 BusinessPersonSelect 组件的设计器节点。转换 SHALL 还原组件的 componentName、props 等属性。

#### Scenario: 转换 personSelect DSL
- **WHEN** dsl2schema 处理 type 为 personSelect 的 DSL 对象
- **THEN** 系统 SHALL 生成 componentName 为 BusinessPersonSelect 的设计器节点

#### Scenario: 还原部门编码属性
- **WHEN** TPersonSelect DSL 中包含 deps 属性
- **THEN** 生成的设计器节点 props SHALL 包含 deps 字段

#### Scenario: 还原选择模式
- **WHEN** TPersonSelect DSL 中包含 mode 属性
- **THEN** 生成的设计器节点 props SHALL 包含 mode 字段

### Requirement: 注册映射关系

系统 SHALL 在 transformer/registry.ts 中注册 personSelect 与 BusinessPersonSelect 的双向映射关系。

#### Scenario: TYPE_TO_COMPONENT 映射
- **WHEN** 查询 TYPE_TO_COMPONENT 字典
- **THEN** personSelect SHALL 映射到 BusinessPersonSelect

#### Scenario: COMPONENT_TO_TYPE 映射
- **WHEN** 查询 COMPONENT_TO_TYPE 字典
- **THEN** BusinessPersonSelect SHALL 映射到 personSelect
