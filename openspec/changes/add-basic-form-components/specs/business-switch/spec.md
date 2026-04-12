## ADDED Requirements

### Requirement: 开关组件 (BusinessSwitch)

系统应提供开关组件，允许用户在两个布尔值状态之间切换。

#### Scenario: 在设计器中拖拽添加开关组件
- **WHEN** 用户从资源面板拖拽"开关"组件到画布
- **THEN** 画布中添加一个开关组件，显示配置表单

#### Scenario: 开关状态切换
- **WHEN** 用户在预览模式点击开关
- **THEN** 开关状态应该在开/关之间切换

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 开关组件应正确转换为 `TSwitch` 类型的 DSL
