## ADDED Requirements

### Requirement: AST 驱动的组件渲染
系统 SHALL 根据引擎 AST 状态树动态渲染对应的 React 组件。

#### Scenario: 根节点渲染
- **WHEN** 引擎初始化完成
- **THEN** 画布渲染 Form 根节点容器

#### Scenario: 子组件渲染
- **WHEN** 用户拖拽 Input 到画布
- **THEN** ComponentTreeWidget 根据 AST Node Name 查找并渲染 Input 组件

### Requirement: 组件字典映射
系统 SHALL 维护组件名称到 React 组件的映射字典。

#### Scenario: 组件查找
- **WHEN** AST 中有名为 "Input" 的节点
- **THEN** 从 components 字典中找到对应的 Input 组件并渲染

### Requirement: 动态节点更新
系统 SHALL 响应 AST 变化并实时更新画布渲染。

#### Scenario: 添加节点
- **WHEN** 用户拖拽新组件到画布
- **THEN** AST 更新，画布立即渲染新组件

#### Scenario: 删除节点
- **WHEN** 用户删除画布中的组件
- **THEN** AST 更新，画布立即移除对应组件
