## MODIFIED Requirements

### Requirement: BusinessRadio 响应式支持
`BusinessRadio` 组件 SHALL 使用 `observer` 包裹，使其能够响应 AST 树上的深层原地数组修改。

#### Scenario: 静态数据配置立即更新
- **WHEN** 用户在右侧配置面板中修改 `datasource`（添加/删除/修改选项）
- **THEN** 画布上的 `BusinessRadio` 组件立即显示修改后的选项

#### Scenario: Observer 包装
- **WHEN** 开发者查看 `BusinessRadio/index.tsx`
- **THEN** 组件函数被 `observer` 包裹，类型转换为 `DnFC<IBusinessRadioProps>`

### Requirement: BusinessRadio 数据清洗
`BusinessRadio` SHALL 对 `datasource` 数据进行清洗，防止空值导致渲染错误。

#### Scenario: 空数据默认值
- **WHEN** `props.datasource` 为 `undefined` 或 `null`
- **THEN** 使用空数组 `[]` 作为默认值

#### Scenario: 空对象处理
- **WHEN** `datasource` 中包含空对象或 `label`/`value` 为空
- **THEN** 为未命名选项生成默认标签（如"未命名选项 1"），为空值生成默认占位值

#### Scenario: 类型安全
- **WHEN** `datasource` 中的 `label` 或 `value` 为非字符串类型
- **THEN** 使用 `String()` 转换为字符串类型
