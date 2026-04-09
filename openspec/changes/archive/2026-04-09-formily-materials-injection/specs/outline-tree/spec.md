## ADDED Requirements

### Requirement: 大纲树层级展示
系统 SHALL 在左侧"大纲树"Tab 展示表单组件的层级结构。

#### Scenario: 树形结构展示
- **WHEN** 用户点击左侧"大纲树"Tab
- **THEN** 显示树形结构，根节点为 Form，子节点为拖入的组件

### Requirement: 节点选中联动
系统 SHALL 支持点击大纲树节点选中画布中对应组件。

#### Scenario: 大纲树选中画布组件
- **WHEN** 用户点击大纲树中的 Input 节点
- **THEN** 画布中对应 Input 组件进入选中状态，显示选中边框

#### Scenario: 画布选中同步大纲树
- **WHEN** 用户点击画布中的组件
- **THEN** 大纲树中对应节点高亮显示

### Requirement: 树节点操作
系统 SHALL 支持在大纲树中对节点进行基本操作。

#### Scenario: 节点删除
- **WHEN** 用户点击大纲树节点的删除按钮
- **THEN** 从 AST 中删除该节点，画布同步移除组件

#### Scenario: 节点拖拽排序
- **WHEN** 用户拖拽大纲树节点调整顺序
- **THEN** AST 中节点顺序更新，画布同步调整渲染顺序
