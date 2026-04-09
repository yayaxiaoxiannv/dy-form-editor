## ADDED Requirements

### Requirement: BusinessInput 组件核心功能

系统 SHALL 提供 BusinessInput 业务组件 (`src/materials/BusinessInput/index.tsx`)，基于 Ant Design Input 组件封装，支持单行文本输入功能。

#### Scenario: 基础文本输入
- **WHEN** 用户在画布中拖入 BusinessInput 组件
- **THEN** 渲染一个 Ant Design Input 输入框，支持文本输入和修改

#### Scenario: 双向数据绑定
- **WHEN** 用户在输入框中输入内容
- **THEN** 组件 SHALL 通过 `value` 和 `onChange` 属性实现受控组件模式

#### Scenario: 布局配置 - span
- **WHEN** 组件配置 `span` 属性为 8、12 或 24
- **THEN** 组件 SHALL 应用对应的 CSS 类名 `grid-item-span-{span}`，在 FormBlock 网格中占据相应栏数

#### Scenario: 布局模式 - layout
- **WHEN** 组件配置 `layout` 属性为 `horizontal`
- **THEN** 组件 SHALL 以水平模式渲染（标题和输入框并排）

#### Scenario: 布局模式 - vertical
- **WHEN** 组件配置 `layout` 属性为 `vertical`
- **THEN** 组件 SHALL 以垂直模式渲染（标题在输入框上方）

### Requirement: BusinessInput 配置项

系统 SHALL 为 BusinessInput 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `placeholder` | string | - | 提示信息 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `disabled` | boolean | false | 是否禁用 |
| `allowClear` | boolean | false | 允许清除 |
| `hidden` | boolean | false | 是否隐藏 |
| `prefix` | string | - | 前缀文字 |
| `suffix` | string | - | 后缀文字 |
| `classNames` | string | - | 自定义样式类 |

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessInput 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性

### Requirement: BusinessInput Designable 集成

系统 SHALL 为 BusinessInput 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessInput'`，`selector` 匹配 `componentName === 'BusinessInput'`，`droppable: false`

#### Scenario: Resource 定义
- **WHEN** 用户从左侧物料区拖拽 BusinessInput 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessInput 实例，包含：
  - `componentName: 'BusinessInput'`
  - `title: '单行文本'`
  - `name: 'text_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessInput
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessInput

### Requirement: CustomInput 移除

系统 SHALL 移除旧的 CustomInput 组件目录 (`src/materials/CustomInput/`)。

#### Scenario: 删除组件文件
- **WHEN** 本变更实施完成
- **THEN** `src/materials/CustomInput/index.tsx` 和 `src/materials/CustomInput/styles.css` SHALL 被删除

#### Scenario: 更新引用
- **WHEN** CustomInput 被移除
- **THEN** `builder.tsx` 中所有引用 CustomInput 的代码 SHALL 被更新为使用 BusinessInput
