## ADDED Requirements

### Requirement: DCheckbox 组件支持多选模式

系统应当支持多选框组，用户可以选择多个选项。

#### Scenario: 用户选择多个选项
- **WHEN** 用户勾选多个复选框
- **THEN** 所有选中选项的值以数组形式设置为表单字段的值

#### Scenario: 用户取消勾选
- **WHEN** 用户取消勾选某个已选中的复选框
- **THEN** 该选项从选中列表中移除，更新后的数组设置为表单字段的值

### Requirement: DCheckbox 组件支持全选功能

系统应当支持全选/取消全选功能。

#### Scenario: 用户点击全选
- **WHEN** `useCheckAll` 为 `true` 且用户点击全选复选框
- **THEN** 所有选项被选中，值数组包含所有选项的值

#### Scenario: 用户取消全选
- **WHEN** 用户取消全选复选框
- **THEN** 所有选项被取消选中，值数组为空

### Requirement: DCheckbox 组件支持本地数据源

系统应当支持使用本地静态数据作为复选框选项。

#### Scenario: 使用本地数据源渲染选项
- **WHEN** schema 中配置 `datasource` 数组
- **THEN** 复选框组显示所有本地选项

### Requirement: DCheckbox 组件支持禁用选项

系统应当支持禁用复选框组中的特定选项。

#### Scenario: 禁用特定选项
- **WHEN** datasource 中某个选项的 `disabled` 为 `true`
- **THEN** 该选项显示为禁用状态，用户无法勾选或取消

### Requirement: DCheckbox 组件支持禁用状态

系统应当支持禁用整个复选框组。

#### Scenario: 整个复选框组被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 所有选项显示为禁用状态，用户无法操作任何选项

### Requirement: DCheckbox 组件支持联动事件

系统应当支持复选框组变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户勾选或取消勾选选项且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
