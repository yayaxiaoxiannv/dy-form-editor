## ADDED Requirements

### Requirement: 多行文本组件 (BusinessTextArea)

系统应提供多行文本输入组件，允许用户输入多行文本并配置行数。

#### Scenario: 在设计器中拖拽添加多行文本组件
- **WHEN** 用户从资源面板拖拽"多行文本"组件到画布
- **THEN** 画布中添加一个多行文本组件，显示配置表单

#### Scenario: 配置文本行数
- **WHEN** 用户在配置面板设置行数
- **THEN** 组件在预览时应该显示指定行数的文本域

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 多行文本组件应正确转换为 `TTextArea` 类型的 DSL
