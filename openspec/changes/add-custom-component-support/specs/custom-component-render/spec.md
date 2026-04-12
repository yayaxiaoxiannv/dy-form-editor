## ADDED Requirements

### Requirement: 自定义组件传入机制
系统 SHALL 允许 `DynamicForm` 和 `MobileDynamicForm` 的使用者通过 `customComponents` 属性传入自定义组件的实现。

#### Scenario: 传入自定义组件
- **WHEN** 使用者向 `DynamicForm` 传入 `customComponents` 属性
- **THEN** 系统接受该属性并在渲染时使用这些组件

#### Scenario: 不传入自定义组件
- **WHEN** 使用者不向 `DynamicForm` 传入 `customComponents` 属性
- **THEN** 系统正常工作，`custom` 类型的组件被跳过

### Requirement: 自定义组件查找和渲染
系统 SHALL 在渲染 `type: 'custom'` 的组件时，从 `customComponents` 对象中查找并渲染对应的组件。

#### Scenario: 找到匹配的自定义组件
- **WHEN** schema 中包含 `type: 'custom'` 且 `component` 字段匹配 `customComponents` 中的 key
- **THEN** 系统使用传入的组件进行渲染，并传递 schema 中的配置参数

#### Scenario: 未找到匹配的自定义组件
- **WHEN** schema 中包含 `type: 'custom'` 但 `component` 字段在 `customComponents` 中不存在
- **THEN** 系统跳过该组件的渲染，不输出警告或错误

#### Scenario: 自定义组件接收 props
- **WHEN** 自定义组件被渲染时
- **THEN** 组件接收包含 schema 完整信息的 `schema` prop

### Requirement: 桌面端和移动端一致性
系统 SHALL 在桌面端和移动端提供一致的自定义组件支持。

#### Scenario: 桌面端渲染自定义组件
- **WHEN** 在桌面端使用 `DynamicForm` 并传入自定义组件
- **THEN** 自定义组件按照桌面端样式正确渲染

#### Scenario: 移动端渲染自定义组件
- **WHEN** 在移动端使用 `MobileDynamicForm` 并传入自定义组件
- **THEN** 自定义组件按照移动端样式正确渲染
