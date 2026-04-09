## ADDED Requirements

### Requirement: Designable 引擎创建与配置
系统 SHALL 使用 `createDesigner` 创建 Designable 引擎实例，配置根组件名为 `Form`。

#### Scenario: 引擎实例化
- **WHEN** FormBuilder 组件挂载
- **THEN** 通过 `useMemo` 创建 Designer 引擎实例，`rootComponentName` 设置为 `'Form'`

### Requirement: Designer 上下文提供者
系统 SHALL 使用 `<Designer>` 组件包裹整个工作区，将引擎实例注入 React 上下文。

#### Scenario: 上下文注入
- **WHEN** 引擎实例创建完成
- **THEN** `<Designer engine={engine}>` 包裹所有子组件，子组件可访问引擎实例

### Requirement: 三栏式工作区布局
系统 SHALL 实现三栏布局：左侧物料区、中间画布区、右侧属性面板区。

#### Scenario: 布局渲染
- **WHEN** 用户进入表单设计器页面
- **THEN** 页面显示三栏布局，各区域高度占满 viewport (100vh)

### Requirement: AST 状态树同步
系统 SHALL 维护 Designable AST 状态树，支持拖拽操作实时更新。

#### Scenario: 拖拽更新 AST
- **WHEN** 用户从物料区拖拽组件到画布
- **THEN** AST 状态树自动更新，画布重新渲染
