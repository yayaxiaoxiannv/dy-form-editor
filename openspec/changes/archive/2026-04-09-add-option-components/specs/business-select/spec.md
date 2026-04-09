## ADDED Requirements

### Requirement: BusinessSelect 组件核心功能

系统 SHALL 提供 BusinessSelect 业务组件（`src/materials/BusinessSelect/index.tsx`），基于 Ant Design Select 组件封装，支持下拉选择功能。

#### Scenario: 基础下拉选择
- **WHEN** 用户在画布中拖入 BusinessSelect 组件
- **THEN** 渲染一个 Ant Design Select 下拉选择框，显示配置的选项列表

#### Scenario: 双向数据绑定
- **WHEN** 用户选择某个选项
- **THEN** 组件 SHALL 通过 `value` 和 `onChange` 属性实现受控组件模式

#### Scenario: 单选模式
- **WHEN** `mode` 配置为 `single`（默认）
- **THEN** 组件 SHALL 只允许选择一个选项

#### Scenario: 多选模式
- **WHEN** `mode` 配置为 `multiple`
- **THEN** 组件 SHALL 允许选择多个选项，显示为标签形式

#### Scenario: 搜索功能
- **WHEN** `showSearch` 配置为 `true`
- **THEN** 组件 SHALL 允许用户在输入框中输入文字搜索选项

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessSelect 配置项

系统 SHALL 为 BusinessSelect 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `placeholder` | string | '请选择' | 提示信息 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `mode` | string | 'single' | 选择模式 (single/multiple) |
| `showSearch` | boolean | false | 支持搜索 |
| `disabled` | boolean | false | 是否禁用 |
| `allowClear` | boolean | false | 允许清除 |
| `hidden` | boolean | false | 是否隐藏 |
| `datasource` | array | [] | 静态选项数据 |
| `$datasource` | string | - | 动态数据源标识 |
| `classNames` | string | - | 自定义样式类 |

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessSelect 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性，其中 datasource 使用 DataSourceSetter 组件

### Requirement: BusinessSelect Designable 集成

系统 SHALL 为 BusinessSelect 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessSelect'`，`selector` 匹配 `componentName === 'BusinessSelect'`，`droppable: false`

#### Scenario: PropsSchema 使用 optionSchema
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 使用 `{ ...optionSchema }` 作为属性配置

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessSelect 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessSelect 实例，包含：
  - `componentName: 'BusinessSelect'`
  - `title: '下拉选择'`
  - `name: 'select_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `datasource: [{ label: '选项一', value: '1' }, { label: '选项二', value: '2' }]`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessSelect
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessSelect
