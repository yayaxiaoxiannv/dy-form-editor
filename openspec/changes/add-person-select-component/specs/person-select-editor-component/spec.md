## ADDED Requirements

### Requirement: 编辑器中实现 BusinessPersonSelect 物料组件

系统 SHALL 在表单编辑器中提供 BusinessPersonSelect 物料组件，支持用户拖拽到画布中使用。组件 SHALL 包含 Behavior 定义和 Resource 定义，能够被 Designable 设计器识别和渲染。

#### Scenario: 从物料面板拖拽组件到画布
- **WHEN** 用户从物料面板点击"部门人员选择"物料
- **THEN** 组件 SHALL 被添加到画布中，并显示默认的组件标题和选择器预览

#### Scenario: 组件在画布中正确渲染
- **WHEN** BusinessPersonSelect 组件被添加到画布
- **THEN** 组件 SHALL 显示为 Ant Design Select 控件，包含标题和选择器

#### Scenario: 组件支持选中与操作
- **WHEN** 用户点击画布中的 BusinessPersonSelect 组件
- **THEN** 组件 SHALL 被选中，右侧配置面板显示对应属性配置

### Requirement: BusinessPersonSelect 支持基础属性

BusinessPersonSelect 组件 SHALL 支持以下基础属性：title（显示名称）、name（字段名）、span（占据栏数）、layout（布局模式）、disabled（是否禁用）、hidden（是否隐藏）、mode（选择模式：单选/多选）。

#### Scenario: 设置组件显示名称
- **WHEN** 用户在配置面板中修改 title 属性
- **THEN** 画布中组件的标题 SHALL 立即更新

#### Scenario: 设置组件字段名
- **WHEN** 用户在配置面板中修改 name 属性
- **THEN** 组件的字段名 SHALL 被设置，用于表单数据绑定

#### Scenario: 切换布局模式
- **WHEN** 用户在配置面板中切换 layout 为 horizontal 或 vertical
- **THEN** 画布中组件的布局 SHALL 立即切换（水平/垂直）

#### Scenario: 禁用/隐藏组件
- **WHEN** 用户在配置面板中设置 disabled 或 hidden 为 true
- **THEN** 组件 SHALL 分别显示为禁用状态或完全不渲染
