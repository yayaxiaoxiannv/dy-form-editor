## ADDED Requirements

### Requirement: FormBlock 容器组件核心功能

FormBlock 是一个基于 CSS Grid 的 24 栏布局容器组件，用户可将其拖入画布并作为其他组件的容器。它 SHALL 支持以下功能：

1. 渲染 24 栏网格布局的容器外壳
2. 显示可选的区块标题
3. 允许拖入其他组件作为子元素
4. 暴露 `id`、`name`、`title` 三个配置项

#### Scenario: 用户拖拽 FormBlock 到画布
- **WHEN** 用户从物料区拖拽 FormBlock 到画布
- **THEN** 画布中显示一个带有 24 栏网格布局的容器，标题默认为"新建业务区块"

#### Scenario: 用户配置 FormBlock 的 id
- **WHEN** 用户在属性面板中设置 `id` 为 "my-block-1"
- **THEN** FormBlock 容器的 DOM 节点 `id` 属性变为 "my-block-1"

#### Scenario: 用户配置 FormBlock 的 name
- **WHEN** 用户在属性面板中设置 `name` 为 "userInfo"
- **THEN** FormBlock 的 `data-name` 属性变为 "userInfo"，用于 Formily Schema 标识

#### Scenario: 用户配置 FormBlock 的 title
- **WHEN** 用户在属性面板中设置 `title` 为 "用户信息"
- **THEN** 容器顶部显示"用户信息"标题文本

#### Scenario: 用户拖入子组件到 FormBlock
- **WHEN** 用户将 Input 组件拖入 FormBlock 容器内
- **THEN** Input 组件成为 FormBlock 的子元素，并在网格布局中渲染

### Requirement: 子元素 span 配置能力

子组件 SHALL 支持通过 `span` 属性配置在 FormBlock 网格中占据的栏数。系统 SHALL 支持以下配置：

1. PC 端（宽度 > 768px）：支持 8 / 12 / 24 三种 span 值
2. 移动端（宽度 ≤ 768px）：强制使用 12 或 24（通过 CSS 媒体查询覆盖）
3. 默认值为 24（全宽显示）

#### Scenario: 子组件配置 span 为 12（PC 端）
- **WHEN** 用户在子组件属性面板中设置 `span` 为 12
- **THEN** 在 PC 端该组件占据 12 栏（50% 宽度）

#### Scenario: 子组件配置 span 为 8（PC 端）
- **WHEN** 用户在子组件属性面板中设置 `span` 为 8
- **THEN** 在 PC 端该组件占据 8 栏（33.33% 宽度）

#### Scenario: 子组件配置 span 为 24（默认）
- **WHEN** 用户未配置 `span` 或使用默认值 24
- **THEN** 该组件占据 24 栏（100% 全宽）

#### Scenario: 移动端自动响应
- **WHEN** 浏览器窗口宽度 ≤ 768px
- **THEN** 无论 PC 端配置为何值，子组件在移动端最多占据 12 栏（50% 宽度）或 24 栏（全宽）

### Requirement: "标准组件"物料分组

在左侧物料区 SHALL 新增一个名为"标准组件"的分组，该分组 SHALL：

1. 显示在物料区最前面（优先于其他分组）
2. 使用 `<AppstoreOutlined />` 图标
3. 包含 FormBlock 容器组件
4. 标题为"标准组件"

#### Scenario: 用户打开物料区
- **WHEN** 用户打开左侧物料区面板
- **THEN** "标准组件"分组显示在最前面，图标为应用商店图标

#### Scenario: 用户拖拽标准组件分组的 FormBlock
- **WHEN** 用户从"标准组件"分组拖拽 FormBlock 到画布
- **THEN** 画布中正确渲染 FormBlock 容器

### Requirement: FormBlock 的行为规约

FormBlock 的 Behavior SHALL 符合 Designable 规范：

1. `name` 为 "FormBlock"
2. `selector` 通过 `node.componentName === 'FormBlock'` 识别节点
3. `designerProps.droppable` 为 `true`，允许作为容器（支持无限嵌套）
4. `designerProps.propsSchema` 仅暴露 `id`、`name`、`title` 三个属性

#### Scenario: Designable 识别 FormBlock 节点
- **WHEN** Designable 引擎遍历 AST 树
- **THEN** 通过 selector 正确识别 componentName 为 "FormBlock" 的节点

#### Scenario: 用户拖入其他组件到 FormBlock 内
- **WHEN** FormBlock 已被添加到画布
- **THEN** 用户可以将其他组件拖入 FormBlock 内，因为 `droppable: true`

#### Scenario: 用户嵌套 FormBlock
- **WHEN** 用户将一个 FormBlock 拖入另一个 FormBlock 内
- **THEN** 内层 FormBlock 正确渲染，并建立新的 24 栏坐标系

#### Scenario: 属性面板仅显示三个配置项
- **WHEN** 用户选中 FormBlock 组件
- **THEN** 右侧属性面板仅显示 `id`、`name`、`title` 三个输入框

### Requirement: FormBlock 的初始资源

FormBlock 的 Resource SHALL 提供以下初始配置：

1. 使用 `icon: 'CardSource'` 或自定义图标
2. 默认 `title` 为 "新建业务区块"
3. 默认 `name` 为随机生成的字符串（如 `block_xxxxxx`）

#### Scenario: 用户从物料区拖拽 FormBlock
- **WHEN** 用户首次拖拽 FormBlock 到画布
- **THEN** FormBlock 的 title 默认为"新建业务区块"，name 为随机值
