## ADDED Requirements

### Requirement: DDateRangePicker 组件支持日期范围选择

系统应当支持日期范围选择，用户可以选择开始日期和结束日期。

#### Scenario: 用户选择日期范围
- **WHEN** 用户在日期范围选择器中选择开始和结束日期
- **THEN** 开始和结束日期的值以数组形式设置为表单字段的值

#### Scenario: 用户清空选择
- **WHEN** 用户点击清除按钮（允许清除时）
- **THEN** 表单字段的值被清空

### Requirement: DDateRangePicker 组件支持多种选择器模式

系统应当支持多种日期范围选择器模式：date、month。

#### Scenario: 日期范围模式（picker='date'）
- **WHEN** schema 中 `picker` 为 'date' 或未指定
- **THEN** 显示日历视图，用户可以选择日期范围

#### Scenario: 月份范围模式（picker='month'）
- **WHEN** schema 中 `picker` 为 'month'
- **THEN** 显示月份选择视图，用户可以选择月份范围

### Requirement: DDateRangePicker 组件支持禁用状态

系统应当支持禁用日期范围选择器。

#### Scenario: 字段被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 日期范围选择器显示为禁用状态，用户无法选择

### Requirement: DDateRangePicker 组件支持联动事件

系统应当支持日期范围变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户选择新的日期范围且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
