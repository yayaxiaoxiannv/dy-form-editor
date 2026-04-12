## ADDED Requirements

### Requirement: DMobileDateRangePicker 组件支持移动端日期范围选择

系统应当支持移动端专用的日期范围选择，开始日期和结束日期分开选择，一次只打开一个日历。

#### Scenario: 用户选择开始日期
- **WHEN** 用户点击开始日期输入框
- **THEN** 只打开开始日期的日历选择器，用户可以选择一个日期

#### Scenario: 用户选择结束日期
- **WHEN** 用户点击结束日期输入框
- **THEN** 只打开结束日期的日历选择器，用户可以选择一个日期

#### Scenario: 用户清空开始日期
- **WHEN** 用户点击开始日期输入框的清除按钮
- **THEN** 开始日期被清空，结束日期保持不变

#### Scenario: 用户清空结束日期
- **WHEN** 用户点击结束日期输入框的清除按钮
- **THEN** 结束日期被清空，开始日期保持不变

### Requirement: DMobileDateRangePicker 组件保持受控组件行为

系统应当保持受控组件行为，与父组件同步值。

#### Scenario: 值变更同步到父组件
- **WHEN** 用户选择开始或结束日期
- **THEN** 调用 onChange 回调，传递包含开始和结束日期的对象

#### Scenario: 外部值更新组件显示
- **WHEN** 父组件更新 value prop
- **THEN** 组件显示的开始和结束日期同步更新

### Requirement: DMobileDateRangePicker 组件支持多种选择器模式

系统应当支持多种日期选择器模式：date、month。

#### Scenario: 日期范围模式（picker='date'）
- **WHEN** schema 中 `picker` 为 'date' 或未指定
- **THEN** 显示日期选择视图，用户可以选择具体的日期

#### Scenario: 月份范围模式（picker='month'）
- **WHEN** schema 中 `picker` 为 'month'
- **THEN** 显示月份选择视图，用户可以选择月份

### Requirement: DMobileDateRangePicker 组件支持自定义格式

系统应当支持自定义日期显示格式。

#### Scenario: 使用自定义格式
- **WHEN** schema 中配置 `format` 属性
- **THEN** 两个输入框使用指定格式显示日期

### Requirement: DMobileDateRangePicker 组件支持禁用状态

系统应当支持禁用日期范围选择器。

#### Scenario: 字段被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 两个输入框都显示为禁用状态，用户无法选择

### Requirement: DMobileDateRangePicker 组件支持联动事件

系统应当支持日期范围变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户选择新的开始或结束日期且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
