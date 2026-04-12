## MODIFIED Requirements

### Requirement: ColumnAdvancedSetter 动态数据源标识配置
弹窗中的动态数据源配置字段标签 SHALL 从 `动态数据源接口 (API)` 改为 `动态数据源标识`。

#### Scenario: 弹窗标签文字显示
- **WHEN** 用户打开"子组件高级配置"弹窗
- **THEN** 动态数据源配置字段的标签显示为"动态数据源标识"，而非"动态数据源接口 (API)"

#### Scenario: 占位符提示
- **WHEN** 动态数据源标识输入框为空且获得焦点
- **THEN** 显示占位符文本"请输入数据源标识，如 dict_type"

### Requirement: Option 组件动态数据源标识配置
`select`、`radio`、`checkbox` 组件的基础设置中 SHALL 支持配置动态数据源标识（`$datasource` 字段）。

#### Scenario: 基础设置中显示动态数据源标识字段
- **WHEN** 用户在右侧配置面板查看 `select`/`radio`/`checkbox` 组件的基础设置
- **THEN** 在"选择模式"配置下方显示"动态数据源标识"输入框

#### Scenario: 输入动态数据源标识
- **WHEN** 用户在"动态数据源标识"输入框中输入文本
- **THEN** 组件的 `$datasource` 属性实时更新为用户输入的值

#### Scenario: 动态数据源标识与静态数据共存
- **WHEN** 组件同时配置了 `$datasource`（动态）和 `datasource`（静态）
- **THEN** 两个字段都保存在组件配置中，运行时根据优先级使用数据源

### Requirement: 数据结构一致性
动态数据源标识（`$datasource`）在 AST 中的存储格式 SHALL 保持一致。

#### Scenario: ColumnAdvancedSetter 保存数据
- **WHEN** 用户在弹窗中配置动态数据源标识并点击确认
- **THEN** 数据以 `$datasource: string` 的格式存储在 `advancedProps.$datasource`

#### Scenario: Option 组件保存数据
- **WHEN** 用户在基础设置中配置动态数据源标识
- **THEN** 数据以 `$datasource: string` 的格式直接存储在组件配置根级别
