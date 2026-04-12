## ADDED Requirements

### Requirement: DDatePicker 组件支持日期选择

系统应当支持日期选择，用户可以选择一个具体的日期。

#### Scenario: 用户选择单个日期
- **WHEN** 用户在日期选择器中选择一个日期
- **THEN** 该日期的值被设置为表单字段的值

#### Scenario: 用户清空选择
- **WHEN** 用户点击清除按钮（允许清除时）
- **THEN** 表单字段的值被清空

### Requirement: DDatePicker 组件支持多种选择器模式

系统应当支持多种日期选择器模式：date、week、month、year。

#### Scenario: 日期模式（picker='date'）
- **WHEN** schema 中 `picker` 为 'date'
- **THEN** 显示日历视图，用户可以选择具体的日期

#### Scenario: 周模式（picker='week'）
- **WHEN** schema 中 `picker` 为 'week'
- **THEN** 显示周选择视图，用户可以选择一年中的第几周

#### Scenario: 月份模式（picker='month'）
- **WHEN** schema 中 `picker` 为 'month'
- **THEN** 显示月份选择视图，用户可以选择月份

#### Scenario: 年份模式（picker='year'）
- **WHEN** schema 中 `picker` 为 'year'
- **THEN** 显示年份选择视图，用户可以选择年份

### Requirement: DDatePicker 组件支持自定义格式

系统应当支持自定义日期显示格式。

#### Scenario: 使用自定义格式
- **WHEN** schema 中配置 `format` 属性
- **THEN** 日期选择器使用指定格式显示日期

### Requirement: DDatePicker 组件支持禁用状态

系统应当支持禁用日期选择器。

#### Scenario: 字段被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 日期选择器显示为禁用状态，用户无法选择

### Requirement: DDatePicker 组件支持联动事件

系统应当支持日期变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户选择新日期且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
