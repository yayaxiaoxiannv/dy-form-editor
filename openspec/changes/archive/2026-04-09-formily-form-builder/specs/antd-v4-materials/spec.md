## ADDED Requirements

### Requirement: Ant Design v4 样式表引入
系统 SHALL 显式引入 `antd/dist/antd.css` 全量样式表，确保画布中组件样式正确渲染。

#### Scenario: 样式表加载
- **WHEN** FormBuilder 组件加载
- **THEN** Ant Design v4 全量样式表被引入，画布中组件显示正确样式

### Requirement: Designable 基础样式引入
系统 SHALL 引入 `@designable/react/dist/bundle.css` 提供编排引擎的基础布局样式。

#### Scenario: 编排样式加载
- **WHEN** FormBuilder 组件加载
- **THEN** Designable 编排样式被引入，拖拽手柄、选中框等 UI 元素正常显示

### Requirement: 标准 Antd 物料库
系统 SHALL 通过 `@designable/formily-antd` 提供标准 Ant Design v4 表单物料，包括 Input、Select、Radio、Checkbox 等组件。

#### Scenario: 物料可用
- **WHEN** 用户打开物料区
- **THEN** 显示 Ant Design v4 标准表单组件列表，可拖拽使用

### Requirement: 物料拖拽生成
系统 SHALL 支持从物料区拖拽组件到画布，自动生成对应的 Formily Schema 节点。

#### Scenario: 拖拽生成字段
- **WHEN** 用户拖拽 Input 组件到画布
- **THEN** 画布中生成对应的 Input 字段，属性面板显示可配置项
