## ADDED Requirements

### Requirement: 画布实时更新
系统 SHALL 在配置修改后实时更新画布上的组件渲染，无需通过其他配置变动触发刷新。

#### Scenario: BusinessTable 列配置更新
- **WHEN** 用户修改 BusinessTable 的列配置（如列名、列宽、控件类型）
- **THEN** 画布上的表格立即显示更新后的列信息

#### Scenario: 选项类组件数据更新
- **WHEN** 用户修改 Radio/Checkbox/Select 的静态选项数据
- **THEN** 画布上的组件立即显示更新后的选项

#### Scenario: 字段名更新
- **WHEN** 用户修改组件的字段名（name）或显示名称（title）
- **THEN** 画布上的组件标签立即更新

#### Scenario: 布局属性更新
- **WHEN** 用户修改组件的占据栏数（span）或布局模式（layout）
- **THEN** 画布上的组件布局和样式立即调整
