## ADDED Requirements

### Requirement: BusinessCheckbox 组件核心功能

系统 SHALL 提供 BusinessCheckbox 业务组件（`src/materials/BusinessCheckbox/index.tsx`），基于 Ant Design Checkbox.Group 组件封装，支持多选复选框功能。

#### Scenario: 基础多选
- **WHEN** 用户在画布中拖入 BusinessCheckbox 组件
- **THEN** 渲染一个 Ant Design Checkbox.Group 复选框组，显示配置的选项列表

#### Scenario: 双向数据绑定
- **WHEN** 用户选择一个或多个选项
- **THEN** 组件 SHALL 通过 `value`（`string[]` 数组）和 `onChange`（输出 `string[]` 数组）属性实现受控组件模式

#### Scenario: 全选按钮显示
- **WHEN** `useCheckAll` 配置为 `true` 且存在选项数据
- **THEN** 组件 SHALL 在选项列表上方渲染全选按钮

#### Scenario: 全选功能
- **WHEN** 用户点击全选按钮且当前未全选
- **THEN** 组件 SHALL 选中所有选项，提交完整的选项值数组

#### Scenario: 取消全选功能
- **WHEN** 用户点击全选按钮且当前已全选
- **THEN** 组件 SHALL 取消所有选项，提交空数组

#### Scenario: 半选状态
- **WHEN** 部分选项被选中（非全选，非全不选）
- **THEN** 全选按钮 SHALL 显示半选状态（indeterminate）

#### Scenario: 全选按钮隐藏条件
- **WHEN** `useCheckAll` 为 `false` 或 datasource 为空
- **THEN** 组件 SHALL 不渲染全选按钮

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessCheckbox 配置项

系统 SHALL 为 BusinessCheckbox 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `disabled` | boolean | false | 是否禁用 |
| `hidden` | boolean | false | 是否隐藏 |
| `datasource` | array | [] | 静态选项数据 |
| `$datasource` | string | - | 动态数据源标识 |
| `useCheckAll` | boolean | false | 启用全选 |
| `$change` | string | - | Change 事件标识 |
| `classNames` | string | - | 自定义样式类 |

**注意**：BusinessCheckbox **不暴露** `mode` 属性（因为复选框天然是多选）。

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessCheckbox 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性

### Requirement: BusinessCheckbox Designable 集成

系统 SHALL 为 BusinessCheckbox 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessCheckbox'`，`selector` 匹配 `componentName === 'BusinessCheckbox'`，`droppable: false`

#### Scenario: PropsSchema 使用 checkboxSchema
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 使用 `{ ...checkboxSchema }` 作为属性配置

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessCheckbox 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessCheckbox 实例，包含：
  - `componentName: 'BusinessCheckbox'`
  - `title: '复选框'`
  - `name: 'checkbox_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `useCheckAll: false`
  - `datasource: [{ label: '选项一', value: '1' }, { label: '选项二', value: '2' }, { label: '选项三', value: '3' }]`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessCheckbox
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessCheckbox
