## ADDED Requirements

### Requirement: DSelect 组件支持单选模式

系统应当支持单选下拉框，用户从选项中选择一个值。

#### Scenario: 用户选择单个选项
- **WHEN** 用户在单选下拉框中选择一个选项
- **THEN** 该选项的值被设置为表单字段的值

#### Scenario: 用户清空选择
- **WHEN** 用户点击清除按钮（允许清除时）
- **THEN** 表单字段的值被清空

### Requirement: DSelect 组件支持多选模式

系统应当支持多选下拉框，用户可以选择多个选项。

#### Scenario: 用户选择多个选项
- **WHEN** 用户在多选下拉框中选择多个选项
- **THEN** 所有选中选项的值以数组形式设置为表单字段的值

#### Scenario: 用户移除已选选项
- **WHEN** 用户在多选模式下移除某个已选选项
- **THEN** 该选项从选中列表中移除，更新后的数组设置为表单字段的值

### Requirement: DSelect 组件支持搜索功能

系统应当支持下拉框搜索，用户可以通过输入文字过滤选项。

#### Scenario: 用户输入搜索关键词
- **WHEN** `showSearch` 为 `true` 且用户输入搜索文字
- **THEN** 下拉列表仅显示匹配搜索文字的选项

### Requirement: DSelect 组件支持本地数据源

系统应当支持使用本地静态数据作为下拉选项。

#### Scenario: 使用本地数据源渲染选项
- **WHEN** schema 中配置 `datasource` 数组
- **THEN** 下拉框显示所有本地选项

### Requirement: DSelect 组件支持远程数据源

系统应当支持从远程接口异步加载下拉选项。

#### Scenario: 从远程数据源加载选项
- **WHEN** schema 中配置 `$datasource` 且 `dataSources` 提供对应 fetcher
- **THEN** 组件加载时调用 fetcher 获取选项数据并渲染

### Requirement: DSelect 组件支持禁用状态

系统应当支持禁用下拉框，用户无法与禁用的字段交互。

#### Scenario: 字段被禁用
- **WHEN** schema 中 `disabled` 为 `true`
- **THEN** 下拉框显示为禁用状态，用户无法选择或清空

### Requirement: DSelect 组件支持联动事件

系统应当支持下拉框变更时触发自定义联动事件。

#### Scenario: 触发变更事件
- **WHEN** 用户选择新选项且 schema 配置 `$change` 事件
- **THEN** 调用 `events` 中对应的事件处理函数
