## ADDED Requirements

### Requirement: 时间选择器组件 (BusinessTime)

系统应提供时间选择器组件，允许用户选择具体时间并配置时间格式。

#### Scenario: 在设计器中拖拽添加时间选择器组件
- **WHEN** 用户从资源面板拖拽"时间选择器"组件到画布
- **THEN** 画布中添加一个时间选择器组件，显示配置表单

#### Scenario: 配置时间格式
- **WHEN** 用户在配置面板设置 format（如 HH:mm:ss）
- **THEN** 组件在预览时应该按照指定格式显示时间

#### Scenario: 配置清除功能
- **WHEN** 用户启用 allowClear 选项
- **THEN** 组件应该显示清除按钮，允许用户清空已选时间

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 时间选择器组件应正确转换为 `TTime` 类型的 DSL
