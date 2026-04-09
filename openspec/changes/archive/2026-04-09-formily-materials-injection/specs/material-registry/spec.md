## ADDED Requirements

### Requirement: 物料分组展示
系统 SHALL 在左侧物料区按功能分组展示可拖拽的 Ant Design 组件物料。

#### Scenario: 基础输入物料展示
- **WHEN** 用户打开左侧"组件"Tab
- **THEN** 显示"基础输入"分组，包含 Input、Password、NumberPicker、TextArea 物料卡片

#### Scenario: 选择组件物料展示
- **WHEN** 用户打开左侧"组件"Tab
- **THEN** 显示"选择组件"分组，包含 Select、Radio、Checkbox、Cascader 物料卡片

#### Scenario: 布局组件物料展示
- **WHEN** 用户打开左侧"组件"Tab
- **THEN** 显示"布局组件"分组，包含 FormLayout、Card、Space 物料卡片

### Requirement: 物料拖拽能力
系统 SHALL 支持从物料区拖拽物料卡片到画布区域。

#### Scenario: 拖拽输入框
- **WHEN** 用户拖拽 Input 物料卡片到画布
- **THEN** 画布中生成对应的 Input 字段组件

#### Scenario: 拖拽布局组件
- **WHEN** 用户拖拽 Card 物料卡片到空白画布
- **THEN** 画布中生成 Card 容器组件，可接受子组件

### Requirement: 物料嵌套规则
系统 SHALL 根据物料的 Behavior 定义执行嵌套规则限制。

#### Scenario: 合法嵌套
- **WHEN** 用户拖拽 Input 到 Card 内部
- **THEN** 允许放置，Input 成为 Card 的子节点

#### Scenario: 非法嵌套阻止
- **WHEN** 用户尝试拖拽组件到不允许子节点的组件（如 Input）内部
- **THEN** 阻止放置，显示不可放置提示
