## ADDED Requirements

### Requirement: DTable 组件支持桌面端表格展示

系统应当支持桌面端使用表格展示可编辑的行数据。

#### Scenario: 用户查看表格数据
- **WHEN** 表单加载包含 table 类型的 schema
- **THEN** 使用 Ant Design Table 组件展示数据，每行显示所有列

#### Scenario: 用户添加新行
- **WHEN** 用户点击"添加"按钮
- **THEN** 在表格末尾添加一个空行，用户可以编辑

#### Scenario: 用户删除行
- **WHEN** 用户点击某行的删除按钮
- **THEN** 该行从表格中移除，其他行自动上移

### Requirement: DTable 组件支持可编辑列

系统应当支持在表格中直接编辑单元格数据。

#### Scenario: 编辑文本列
- **WHEN** 列类型为 `text`
- **THEN** 单元格显示文本输入框，用户可以直接编辑

#### Scenario: 编辑选择列
- **WHEN** 列类型为 `select`
- **THEN** 单元格显示下拉选择器，用户可以选择选项

#### Scenario: 编辑日期列
- **WHEN** 列类型为 `date`
- **THEN** 单元格显示日期选择器，用户可以选择日期

### Requirement: DTable 组件支持远程数据源

系统应当支持列使用远程数据源加载选项。

#### Scenario: 加载远程选项
- **WHEN** 列配置 `$datasource` 且 DynamicForm 提供对应的 `dataSources`
- **THEN** 单元格加载时调用 fetcher 获取选项数据

### Requirement: DTable 组件支持列宽度配置

系统应当支持配置列的宽度。

#### Scenario: 使用列宽度配置
- **WHEN** 列配置 `width` 属性
- **THEN** 表格列使用指定的宽度

### Requirement: DTable 组件支持边框样式

系统应当支持表格边框样式配置。

#### Scenario: 使用边框
- **WHEN** schema 配置 `bordered: true`
- **THEN** 表格显示边框

### Requirement: DTable 组件支持禁用插入

系统应当支持禁用添加行功能。

#### Scenario: 禁用添加行
- **WHEN** schema 配置 `canInsert: false`
- **THEN** 不显示"添加"按钮，用户无法添加新行

### Requirement: DTable 组件支持联动事件

系统应当支持表格数据变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户添加、删除或编辑行且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
