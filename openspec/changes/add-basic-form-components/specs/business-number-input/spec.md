## ADDED Requirements

### Requirement: 数字输入组件 (BusinessNumberInput)

系统应提供数字输入组件，允许用户输入数值并配置最小值、最大值等约束。

#### Scenario: 在设计器中拖拽添加数字输入组件
- **WHEN** 用户从资源面板拖拽"数字输入"组件到画布
- **THEN** 画布中添加一个数字输入组件，显示配置表单

#### Scenario: 配置数字范围
- **WHEN** 用户在配置面板设置最小值和最大值
- **THEN** 组件在预览和运行时应该限制输入范围

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 数字输入组件应正确转换为 `TNumberInput` 类型的 DSL
