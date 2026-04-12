## ADDED Requirements

### Requirement: mobileRegistry 支持移动端专用组件注入

系统应当支持在移动端使用独立的组件注册表，允许特定组件使用移动端专用实现。

#### Scenario: 移动端使用 mobileRegistry
- **WHEN** 移动端 DynamicForm 初始化
- **THEN** 使用 mobileRegistry 而非 desktop registry 查找组件

#### Scenario: DMobileDateRangePicker 替换 DDateRangePicker
- **WHEN** schema 类型为 `dateRange` 且在移动端
- **THEN** 使用 DMobileDateRangePicker 而非 DDateRangePicker

### Requirement: mobileRegistry 支持组件回退机制

系统应当支持当移动端没有专用组件时，回退到桌面端组件。

#### Scenario: 使用桌面端组件作为回退
- **WHEN** mobileRegistry 中没有某个类型的专用组件
- **THEN** 回退到使用 desktop 组件

#### Scenario: 仅注册需要特殊处理的组件
- **WHEN** 定义 mobileRegistry
- **THEN** 只注册 DMobileDateRangePicker 等需要移动端特殊处理的组件，其他复用 desktop 组件
