## ADDED Requirements

### Requirement: Formily 引擎实例化与初始化
系统 SHALL 在应用启动时创建 Formily 表单引擎实例，并维护全局唯一的表单状态树。

#### Scenario: 引擎成功挂载
- **WHEN** 用户访问 `/builder` 路由
- **THEN** Formily 引擎实例被创建并可用于表单状态管理

### Requirement: 表单 Schema 数据结构
系统 SHALL 使用 Formily JSON Schema 格式存储表单结构，包含组件类型、属性和字段定义。

#### Scenario: Schema 初始化
- **WHEN** 引擎初始化完成
- **THEN** 创建空的 Formily Schema 树，根节点为 `Form` 组件

### Requirement: 表单验证引擎
系统 SHALL 集成 Formily 内置验证器，支持必填、格式、自定义规则等验证类型。

#### Scenario: 字段验证执行
- **WHEN** 用户在画布中配置字段验证规则
- **THEN** 验证规则被注册到 Formily 引擎并在提交时执行
