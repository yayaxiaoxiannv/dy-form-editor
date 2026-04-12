## ADDED Requirements

### Requirement: DRadio 组件支持单选组

系统应当支持单选组，用户从多个互斥选项中选择一个。

#### Scenario: 用户选择单个选项
- **WHEN** 用户点击单选组中的某个选项
- **THEN** 该选项的值被设置为表单字段的值，其他选项自动取消选中

#### Scenario: 用户无法取消选择
- **WHEN** 用户尝试取消已选中的单选选项
- **THEN** 保持当前选中状态（单选组必须选择一个选项）

### Requirement: DRadio 组件支持本地数据源

系统应当支持使用本地静态数据作为单选组选项。

#### Scenario: 使用本地数据源渲染选项
- **WHEN** schema 中配置 `datasource` 数组
- **THEN** 单选组显示所有本地选项

### Requirement: DRadio 组件支持禁用选项

系统应当支持禁用单选组中的特定选项。

#### Scenario: 禁用特定选项
- **WHEN** datasource 中某个选项的 `disabled` 为 `true`
- **THEN** 该选项显示为禁用状态，用户无法选择

### Requirement: DRadio 组件支持禁用状态

系统应当支持禁用整个单选组。

#### Scenario: 整个单选组被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 所有选项显示为禁用状态，用户无法选择任何选项

### Requirement: DRadio 组件支持联动事件

系统应当支持单选组变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户选择新选项且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
