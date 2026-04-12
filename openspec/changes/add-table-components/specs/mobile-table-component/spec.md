## ADDED Requirements

### Requirement: DMobileTable 组件支持移动端卡片展示

系统应当支持移动端使用卡片展示可编辑的行数据。

#### Scenario: 用户查看卡片数据
- **WHEN** 表单加载包含 table 类型的 schema
- **THEN** 每行数据显示为一个卡片，包含所有列的表单字段

#### Scenario: 用户添加新卡片
- **WHEN** 用户点击"添加"按钮
- **THEN** 在卡片列表末尾添加一个空卡片，用户可以编辑

#### Scenario: 用户删除卡片
- **WHEN** 用户点击某个卡片的删除按钮
- **THEN** 该卡片从列表中移除，其他卡片自动上移

### Requirement: DMobileTable 组件支持垂直布局

系统应当支持在卡片中使用垂直布局展示字段。

#### Scenario: 字段垂直排列
- **WHEN** 渲染卡片内容
- **THEN** 每个字段使用垂直布局（标签在上，输入框在下）

#### Scenario: 显示必填标记
- **WHEN** 字段有 `required` 规则
- **THEN** 标签前显示红色星号标记

### Requirement: DMobileTable 组件支持可编辑字段

系统应当支持在卡片中编辑字段数据。

#### Scenario: 编辑文本字段
- **WHEN** 列类型为 `text`
- **THEN** 字段显示文本输入框，用户可以直接编辑

#### Scenario: 编辑选择字段
- **WHEN** 列类型为 `select`
- **THEN** 字段显示下拉选择器，用户可以选择选项

#### Scenario: 编辑日期字段
- **WHEN** 列类型为 `date`
- **THEN** 字段显示日期选择器，用户可以选择日期

### Requirement: DMobileTable 组件支持远程数据源

系统应当支持字段使用远程数据源加载选项。

#### Scenario: 加载远程选项
- **WHEN** 列配置 `$datasource` 且 DynamicForm 提供对应的 `dataSources`
- **THEN** 字段加载时调用 fetcher 获取选项数据

### Requirement: DMobileTable 组件支持计数徽章

系统应当支持显示当前卡片数量的徽章。

#### Scenario: 显示卡片计数
- **WHEN** 有行数据时
- **THEN** 在标题旁显示计数徽章，格式为"N 项"

### Requirement: DMobileTable 组件支持删除按钮

系统应当支持在卡片右上角显示删除按钮。

#### Scenario: 显示删除按钮
- **WHEN** 渲染卡片时
- **THEN** 在卡片右上角显示删除按钮（X 图标）

#### Scenario: 点击删除按钮
- **WHEN** 用户点击删除按钮
- **THEN** 该卡片从列表中移除

### Requirement: DMobileTable 组件支持添加按钮

系统应当支持在底部显示添加按钮。

#### Scenario: 显示添加按钮
- **WHEN** schema 未配置 `canInsert: false`
- **THEN** 在卡片列表底部显示"添加 XXX"按钮

#### Scenario: 点击添加按钮
- **WHEN** 用户点击添加按钮
- **THEN** 添加一个空卡片到列表末尾

### Requirement: DMobileTable 组件支持联动事件

系统应当支持卡片数据变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户添加、删除或编辑卡片且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
