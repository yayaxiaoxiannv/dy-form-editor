## ADDED Requirements

### Requirement: 自定义组件 (BusinessCustom)

系统应提供自定义组件，允许用户动态选择组件类型并配置数据源。

#### Scenario: 在设计器中拖拽添加自定义组件
- **WHEN** 用户从资源面板拖拽"自定义组件"组件到画布
- **THEN** 画布中添加一个自定义组件，显示配置表单

#### Scenario: 配置组件类型
- **WHEN** 用户在配置面板设置 component 标识
- **THEN** 组件在预览时应该渲染对应类型的组件

#### Scenario: 配置动态数据源
- **WHEN** 用户设置 $datasource 标识
- **THEN** 组件在运行时应该能够从指定数据源加载数据

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 自定义组件应正确转换为 `TCustomComponent` 类型的 DSL
