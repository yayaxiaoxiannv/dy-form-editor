## ADDED Requirements

### Requirement: DSL 到 Formily Schema 转换

系统 SHALL 提供将业务 DSL 数组转换为标准 Formily JSON Schema 的功能。

#### Scenario: 成功转换基础表单元素

- **WHEN** 输入包含 `TInput`、`TSelect`、`TTextArea` 等基础元素的 DSL 数组
- **THEN** 系统输出对应的 Formily Schema，包含正确的 `type`、`title`、`x-decorator`、`x-component` 字段

#### Scenario: 成功转换容器组件

- **WHEN** 输入包含 `TFormBlock` 容器组件（带有 `children` 数组）
- **THEN** 系统递归转换 `children` 数组，生成嵌套的 Formily Schema 结构

#### Scenario: 成功转换选项类组件

- **WHEN** 输入包含 `TSelect`、`TRadio`、`TCheckbox` 等选项类组件（带有 `datasource` 或 `$datasource`）
- **THEN** 系统保留数据源配置到 Schema 的 `x-component-props` 中

#### Scenario: 不支持的组件类型处理

- **WHEN** 输入包含未在 `TYPE_TO_COMPONENT` 映射表中注册的组件类型
- **THEN** 系统输出警告日志并跳过该组件，继续转换其他有效组件

### Requirement: Formily Schema 到 Designable TreeNode 转换

系统 SHALL 使用 `@designable/formily-transformer` 将 Formily Schema 转换为 Designable TreeNode。

#### Scenario: 成功转换完整 Schema

- **WHEN** 输入有效的 Formily Schema 对象
- **THEN** 系统输出可被 Designable 引擎识别的 TreeNode 结构

#### Scenario: Schema 格式错误处理

- **WHEN** 输入的 Schema 缺少必需字段或格式不正确
- **THEN** 系统抛出描述性错误，提示具体的字段和原因
