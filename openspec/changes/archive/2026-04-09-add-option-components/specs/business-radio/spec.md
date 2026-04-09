## ADDED Requirements

### Requirement: BusinessRadio 组件核心功能

系统 SHALL 提供 BusinessRadio 业务组件（`src/materials/BusinessRadio/index.tsx`），基于 Ant Design Radio.Group 组件封装，支持单选框功能。

#### Scenario: 基础单选框
- **WHEN** 用户在画布中拖入 BusinessRadio 组件
- **THEN** 渲染一个 Ant Design Radio.Group 单选框组，显示配置的选项列表

#### Scenario: 双向数据绑定
- **WHEN** 用户选择某个选项
- **THEN** 组件 SHALL 通过 `value` 和 `onChange` 属性实现受控组件模式

#### Scenario: 单选行为
- **WHEN** 用户已选择一个选项，再次点击其他选项
- **THEN** 组件 SHALL 自动取消前一个选项，选中新选项（单选互斥）

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessRadio 配置项

系统 SHALL 为 BusinessRadio 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `placeholder` | string | - | 提示信息 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `disabled` | boolean | false | 是否禁用 |
| `hidden` | boolean | false | 是否隐藏 |
| `datasource` | array | [] | 静态选项数据 |
| `$datasource` | string | - | 动态数据源标识 |
| `classNames` | string | - | 自定义样式类 |

**注意**：BusinessRadio **不暴露**以下属性（因为不适用于单选框）：
- `mode`：单选框天然是单选，不需要切换
- `showSearch`：单选框不支持搜索
- `allowClear`：单选框不支持清除

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessRadio 组件
- **THEN** 右侧属性面板 SHALL 只显示上述适用的配置项，不显示 mode、showSearch、allowClear

### Requirement: BusinessRadio Designable 集成

系统 SHALL 为 BusinessRadio 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessRadio'`，`selector` 匹配 `componentName === 'BusinessRadio'`，`droppable: false`

#### Scenario: PropsSchema 属性收敛
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 从 `optionSchema` 中剔除 `mode`、`showSearch`、`allowClear` 属性，只保留适用的属性

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessRadio 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessRadio 实例，包含：
  - `componentName: 'BusinessRadio'`
  - `title: '单选框'`
  - `name: 'radio_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `datasource: [{ label: '选项一', value: '1' }, { label: '选项二', value: '2' }]`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessRadio
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessRadio
