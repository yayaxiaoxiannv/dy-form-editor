## ADDED Requirements

### Requirement: BusinessDateRange 组件核心功能

系统 SHALL 提供 BusinessDateRange 业务组件（`src/materials/BusinessDateRange/index.tsx`），基于 Ant Design DatePicker.RangePicker 组件封装，支持日期范围选择功能。

#### Scenario: 基础日期范围选择
- **WHEN** 用户在画布中拖入 BusinessDateRange 组件
- **THEN** 渲染一个 Ant Design RangePicker 日期范围选择器，显示开始日期和结束日期

#### Scenario: 双向数据绑定
- **WHEN** 用户选择日期范围
- **THEN** 组件 SHALL 通过 `value`（`[string, string]` 数组）和 `onChange`（输出 `[string, string]` 数组）属性实现受控组件模式

#### Scenario: 值类型转换
- **WHEN** 引擎传入 `value: ["2025-01-01", "2025-01-31"]`
- **THEN** 组件 SHALL 转换为 `[moment, moment]` 传给 RangePicker

#### Scenario: onChange 输出
- **WHEN** 用户选择日期范围后触发 onChange
- **THEN** 组件 SHALL 输出 `[string, string]` 数组格式（如 `["2025-01-01", "2025-01-31"]`）

#### Scenario: picker 类型配置
- **WHEN** `picker` 配置为 `date`
- **THEN** 组件 SHALL 渲染日期范围选择面板

#### Scenario: format 格式化
- **WHEN** `format` 配置为 `YYYY-MM-DD`
- **THEN** 组件 SHALL 以该格式显示和输出日期字符串

#### Scenario: placeholder 分割
- **WHEN** `placeholder` 配置为 `"开始日期，结束日期"`
- **THEN** 组件 SHALL 使用逗号分割，开始日期占位符为 `"开始日期"`，结束日期占位符为 `"结束日期"`

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessDateRange 配置项

系统 SHALL 为 BusinessDateRange 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `placeholder` | string | '开始日期，结束日期' | 提示信息（逗号分割） |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `picker` | string | 'date' | 选择器类型 (date/month/week/year) |
| `format` | string | 'YYYY-MM-DD' | 日期格式化 |
| `disabled` | boolean | false | 是否禁用 |
| `allowClear` | boolean | false | 允许清除 |
| `hidden` | boolean | false | 是否隐藏 |
| `$change` | string | - | Change 事件标识 |
| `classNames` | string | - | 自定义样式类 |

**注意**：`placeholder` 字段使用逗号分割为两个占位符，分别用于开始日期和结束日期。

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessDateRange 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性

### Requirement: BusinessDateRange Designable 集成

系统 SHALL 为 BusinessDateRange 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessDateRange'`，`selector` 匹配 `componentName === 'BusinessDateRange'`，`droppable: false`

#### Scenario: PropsSchema 使用 dateElementSchema
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 使用 `{ ...dateElementSchema }` 作为属性配置

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessDateRange 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessDateRange 实例，包含：
  - `componentName: 'BusinessDateRange'`
  - `title: '日期范围'`
  - `name: 'daterange_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `picker: 'date'`
  - `format: 'YYYY-MM-DD'`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessDateRange
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessDateRange
