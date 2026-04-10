## MODIFIED Requirements

### Requirement: BusinessCheckbox 配置项

**变更说明：** 移除提示信息和搜索支持相关配置，调整「全选」按钮的画布布局。

系统 SHALL 为 BusinessCheckbox 组件提供以下可配置属性：

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `title` | string | - | 显示名称 |
| `name` | string | - | 字段名 |
| `span` | number | 24 | 占据栏数 (8/12/24) |
| `layout` | string | 'vertical' | 布局模式 (horizontal/vertical) |
| `disabled` | boolean | false | 是否禁用 |
| `hidden` | boolean | false | 是否隐藏 |
| `datasource` | array | [] | 静态选项数据（动态增删 list） |
| `useCheckAll` | boolean | false | 启用全选 |
| `classNames` | string | - | 自定义样式类 |

**移除的属性：**
- `placeholder`：复选框不需要提示信息
- `showSearch`：复选框不支持搜索功能
- `$datasource`、`$change`：简化配置，移除事件标识

#### Scenario: 配置属性面板
- **WHEN** 用户在画布中选中 BusinessCheckbox 组件
- **THEN** 右侧属性面板显示上述所有可配置属性，不包含 placeholder 和 showSearch

#### Scenario: 画布渲染 - 全选按钮布局
- **WHEN** `useCheckAll` 为 `true` 且组件处于画布编辑状态
- **THEN** 「全选」按钮与标题在同一行显示，右对齐

### Requirement: BusinessCheckbox Designable 集成

**变更说明：** 更新 Resource 默认配置，移除不必要的属性。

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
  - **不包含** placeholder、showSearch、$datasource、$change 等属性
