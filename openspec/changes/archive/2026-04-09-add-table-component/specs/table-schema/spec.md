## ADDED Requirements

### Requirement: tableSchema 基础架构

系统 SHALL 提供 `tableSchema`（`src/materials/schemaFactory.ts`），定义表格组件的配置 Schema。

#### Scenario: 继承 FormElement 基础属性
- **WHEN** 开发者导入 `tableSchema`
- **THEN** 可获得 `formElementSchema` 的全部属性（span、layout、title、name、disabled、allowClear、hidden、classNames）

#### Scenario: bordered 配置项
- **WHEN** 组件使用 `tableSchema`
- **THEN** SHALL 提供 `bordered` 属性，用于控制表格是否显示边框，默认为 true

#### Scenario: canInsert 配置项
- **WHEN** 组件使用 `tableSchema`
- **THEN** SHALL 提供 `canInsert` 属性，用于控制是否显示"新增一行"按钮，默认为 true

#### Scenario: columns 数组配置项
- **WHEN** 组件使用 `tableSchema`
- **THEN** SHALL 提供 `columns` 属性，类型为数组，使用 ArrayItems 组件进行可视化配置

### Requirement: TTableColumn 列配置结构

系统 SHALL 定义 `TTableColumn` 接口，包含列的基础配置和控件类型。

#### Scenario: title 配置项
- **WHEN** 配置列的 `title`
- **THEN** SHALL 显示在表头，作为列名

#### Scenario: name 配置项
- **WHEN** 配置列的 `name`
- **THEN** SHALL 作为数据字段的键名（dataIndex）

#### Scenario: width 配置项
- **WHEN** 配置列的 `width`
- **THEN** SHALL 控制列宽（可选）

#### Scenario: type 配置项
- **WHEN** 配置列的 `type`
- **THEN** SHALL 支持 text（文本输入）、select（下拉选择）、date（日期选择）三种控件类型，默认为 text

#### Scenario: datasource 配置项
- **WHEN** 列的 `type` 配置为 `select`
- **THEN** SHALL 显示 `datasource` 配置项，使用 DataSourceSetter 配置选项数据

#### Scenario: datasource 联动隐藏
- **WHEN** 列的 `type` 配置为 `text` 或 `date`
- **THEN** SHALL 隐藏 `datasource` 配置项

### Requirement: tableSchema 与 ArrayItems 集成

系统 SHALL 将 `tableSchema.columns` 的 `x-component` 设置为 `ArrayItems`。

#### Scenario: ArrayItems 渲染
- **WHEN** 用户在属性面板中配置 columns 字段
- **THEN** SHALL 渲染 ArrayItems 组件，提供添加、删除、排序列配置的功能

#### Scenario: 列配置编辑
- **WHEN** 用户使用 ArrayItems 编辑列配置
- **THEN** SHALL 支持添加新列、删除现有列、调整列顺序

#### Scenario: 列配置数据结构
- **WHEN** 用户完成配置
- **THEN** SHALL 输出格式为 `TTableColumn[]` 的 JSON 数组
