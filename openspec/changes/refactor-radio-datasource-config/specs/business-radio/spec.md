## MODIFIED Requirements

### Requirement: BusinessRadio 静态数据配置复用
`BusinessRadio` 组件 SHALL 复用 `optionSchema` 的 `basicGroup` 和 `dataGroup`，与 `BusinessSelect` 和 `BusinessCheckbox` 保持一致。

#### Scenario: 配置面板显示
- **WHEN** 用户在画布中选中 `BusinessRadio` 组件
- **THEN** 右侧配置面板显示"基础设置"和"静态数据配置"两个分组，与 `BusinessCheckbox` 的结构一致

#### Scenario: 静态数据配置 UI
- **WHEN** 用户展开"静态数据配置"分组
- **THEN** 显示 `ArrayItems` 列表，包含选项的显示值、实际值输入框，以及添加/删除/排序按钮

#### Scenario: 动态数据源标识配置
- **WHEN** 用户在"基础设置"中查看配置
- **THEN** 显示"动态数据源标识"输入框（来自 `optionSchema.basicGroup` 的 `$datasource` 字段）

### Requirement: Radio 移除独立 schema
`BusinessRadio` SHALL 不再使用独立的 `radioSchema` 定义。

#### Scenario: 代码清理
- **WHEN** 开发者查看 `BusinessRadio/index.tsx`
- **THEN** 不再包含 `radioSchema` 常量定义，改用 `optionSchema`

#### Scenario: 行为一致性
- **WHEN** 修改 `optionSchema` 的静态数据配置结构
- **THEN** `BusinessRadio` 的配置面板自动同步更新
