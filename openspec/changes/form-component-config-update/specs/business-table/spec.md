## MODIFIED Requirements

### Requirement: BusinessTable 组件核心功能

**变更说明：** 添加边框配置的实时画布同步能力。

#### Scenario: bordered 配置
- **WHEN** `bordered` 配置为 `true`
- **THEN** 表格 SHALL 显示边框

#### Scenario: bordered 配置实时更新
- **WHEN** 用户在属性面板中切换 `bordered` 开关
- **THEN** 画布上的表格边框状态立即更新，无需其他配置变动触发

#### Scenario: 列配置实时更新
- **WHEN** 用户修改 `columns` 配置（如列名、列宽、控件类型）
- **THEN** 画布上的表格列显示立即更新，无需其他配置变动触发

### Requirement: BusinessTable 配置项

**变更说明：** 将「表单名」改名为「字段名」，列配置归属于「列配置」分组。

系统 SHALL 为 BusinessTable 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 字段名 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `bordered` | boolean | true | 显示边框 |
| `canInsert` | boolean | true | 允许新增行 |
| `columns` | array | [] | 列配置数组（动态增删 list） |
| `disabled` | boolean | false | 是否禁用 |
| `hidden` | boolean | false | 是否隐藏 |
| `classNames` | string | - | 自定义样式类 |

**配置分组：**
- **字段配置**: title、name、span、layout、disabled、hidden、classNames
- **列配置**: bordered、canInsert、columns

#### Scenario: 配置属性面板分组
- **WHEN** 用户在画布中选中 BusinessTable 组件
- **THEN** 右侧属性面板显示「字段配置」和「列配置」两个分组

#### Scenario: 列配置动态增删
- **WHEN** 用户在「列配置」分组中操作
- **THEN** 可以添加、删除、编辑列配置项，每项包含列名、字段名、列宽、控件类型

### Requirement: BusinessTable Designable 集成

**变更说明：** 更新 Resource 默认配置，移除不必要的默认列配置。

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
  - `columns: []`（空数组，由用户自行添加列配置）
