## ADDED Requirements

### Requirement: BusinessDate 组件核心功能

系统 SHALL 提供 BusinessDate 业务组件（`src/materials/BusinessDate/index.tsx`），基于 Ant Design DatePicker 组件封装，支持单日期选择功能。

#### Scenario: 基础日期选择
- **WHEN** 用户在画布中拖入 BusinessDate 组件
- **THEN** 渲染一个 Ant Design DatePicker 日期选择器，显示配置的日期格式

#### Scenario: 双向数据绑定
- **WHEN** 用户选择某个日期
- **THEN** 组件 SHALL 通过 `value`（字符串）和 `onChange`（输出字符串）属性实现受控组件模式

#### Scenario: picker 类型配置
- **WHEN** `picker` 配置为 `date`
- **THEN** 组件 SHALL 渲染日期选择面板（选择年月日）

#### Scenario: picker 类型配置 - month
- **WHEN** `picker` 配置为 `month`
- **THEN** 组件 SHALL 渲染月份选择面板（只选择年月）

#### Scenario: picker 类型配置 - week
- **WHEN** `picker` 配置为 `week`
- **THEN** 组件 SHALL 渲染周选择面板（选择年第几周）

#### Scenario: picker 类型配置 - year
- **WHEN** `picker` 配置为 `year`
- **THEN** 组件 SHALL 渲染年份选择面板（只选择年）

#### Scenario: format 格式化
- **WHEN** `format` 配置为 `YYYY-MM-DD`
- **THEN** 组件 SHALL 以该格式显示和输出日期字符串

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessDate 配置项

系统 SHALL 为 BusinessDate 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 表单字段名 |
| `placeholder` | string | '请选择日期' | 提示信息 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `picker` | string | 'date' | 选择器类型 (date/month/week/year) |
| `format` | string | 'YYYY-MM-DD' | 日期格式化 |
| `disabled` | boolean | false | 是否禁用 |
| `allowClear` | boolean | false | 允许清除 |
| `hidden` | boolean | false | 是否隐藏 |
| `$change` | string | - | Change 事件标识 |
| `classNames` | string | - | 自定义样式类 |

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessDate 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性

### Requirement: BusinessDate Designable 集成

系统 SHALL 为 BusinessDate 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessDate'`，`selector` 匹配 `componentName === 'BusinessDate'`，`droppable: false`

#### Scenario: PropsSchema 使用 dateElementSchema
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 使用 `{ ...dateElementSchema }` 作为属性配置

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessDate 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessDate 实例，包含：
  - `componentName: 'BusinessDate'`
  - `title: '日期选择'`
  - `name: 'date_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `picker: 'date'`
  - `format: 'YYYY-MM-DD'`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessDate
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessDate
