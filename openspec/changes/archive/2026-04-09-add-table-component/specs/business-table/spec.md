## ADDED Requirements

### Requirement: BusinessTable 组件核心功能

系统 SHALL 提供 BusinessTable 业务组件（`src/materials/BusinessTable/index.tsx`），基于 Ant Design Table 组件封装，支持数据表格展示和编辑功能。

#### Scenario: 非容器元素模式
- **WHEN** 用户在画布中拖入 BusinessTable 组件
- **THEN** 组件 SHALL 作为叶子节点（`droppable: false`），不接受拖拽的子组件

#### Scenario: 表格渲染
- **WHEN** 用户配置了 `columns` 数组
- **THEN** 组件 SHALL 遍历 `columns`，渲染 Antd Table 外壳，显示列头和控件占位文本

#### Scenario: 控件占位显示
- **WHEN** 列的 `type` 为 `text`
- **THEN** 单元格 SHALL 显示 `[text 控件]` 占位文本

#### Scenario: 控件占位显示 - select
- **WHEN** 列的 `type` 为 `select`
- **THEN** 单元格 SHALL 显示 `[select 控件]` 占位文本

#### Scenario: 控件占位显示 - date
- **WHEN** 列的 `type` 为 `date`
- **THEN** 单元格 SHALL 显示 `[date 控件]` 占位文本

#### Scenario: bordered 配置
- **WHEN** `bordered` 配置为 `true`
- **THEN** 表格 SHALL 显示边框

#### Scenario: canInsert 按钮
- **WHEN** `canInsert` 配置为 `true`
- **THEN** 表格下方 SHALL 显示"新增一行"按钮（虚线按钮）

#### Scenario: 布局配置
- **WHEN** 组件配置 `span` 和 `layout` 属性
- **THEN** 组件 SHALL 与 BusinessInput 保持一致的布局行为（水平/垂直模式，span 栏数）

### Requirement: BusinessTable 配置项

系统 SHALL 为 BusinessTable 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 表格标题 |
| `name` | string | - | 表单字段名 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `bordered` | boolean | true | 显示边框 |
| `canInsert` | boolean | true | 允许新增行 |
| `columns` | array | [] | 列配置数组 |
| `disabled` | boolean | false | 是否禁用 |
| `hidden` | boolean | false | 是否隐藏 |
| `classNames` | string | - | 自定义样式类 |

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessTable 组件
- **THEN** 右侧属性面板 SHALL 显示上述所有可配置属性，其中 `columns` 使用 ArrayItems 组件编辑

### Requirement: BusinessTable Designable 集成

系统 SHALL 为 BusinessTable 组件创建 Designable Behavior 和 Resource。

#### Scenario: Behavior 定义
- **WHEN** 组件通过 `createBehavior` 定义
- **THEN** SHALL 设置 `name: 'BusinessTable'`，`selector` 匹配 `componentName === 'BusinessTable'`，`droppable: false`

#### Scenario: PropsSchema 使用 tableSchema
- **WHEN** 定义 `designerProps.propsSchema`
- **THEN** SHALL 使用 `{ ...tableSchema }` 作为属性配置

#### Scenario: Resource 默认配置
- **WHEN** 用户从左侧物料区拖拽 BusinessTable 到画布
- **THEN** SHALL 创建一个默认配置的 BusinessTable 实例，包含：
  - `componentName: 'BusinessTable'`
  - `title: '数据表格'`
  - `name: 'table_{随机字符串}'`
  - `span: 24`
  - `layout: 'vertical'`
  - `bordered: true`
  - `canInsert: true`
  - `columns: [{ title: '列 1', name: 'col1', type: 'text' }, { title: '列 2', name: 'col2', type: 'select' }]`

#### Scenario: 组件注册
- **WHEN** 在 `builder.tsx` 中注册 BusinessTable
- **THEN** SHALL 在 `ResourceWidget` 和 `ComponentTreeWidget.components` 中添加 BusinessTable
