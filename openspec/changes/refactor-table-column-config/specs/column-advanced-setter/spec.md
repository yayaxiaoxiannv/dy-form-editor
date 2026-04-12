## ADDED Requirements

### Requirement: ColumnAdvancedSetter 组件基础功能
组件 SHALL 接收 `value` 和 `onChange` 属性，其中 `value` 为包含 `datasource` 和 `$datasource` 的对象，`onChange` 用于将编辑后的数据写回 AST。

#### Scenario: 组件接收初始值
- **WHEN** 组件挂载且 `props.value` 包含 `{ datasource: [{ label: 'A', value: 'a' }], $datasource: '/api/test' }`
- **THEN** 组件内部状态应正确初始化该数据

#### Scenario: 组件接收空值
- **WHEN** 组件挂载且 `props.value` 为 `undefined` 或 `null`
- **THEN** 组件内部状态应初始化为 `{ datasource: [], $datasource: '' }`

### Requirement: 弹窗打开与数据加载
用户 SHALL 能够通过点击"配置子表单数据源"按钮打开弹窗，弹窗打开时 SHALL 深拷贝当前配置到临时状态。

#### Scenario: 点击按钮打开弹窗
- **WHEN** 用户点击"配置子表单数据源"按钮
- **THEN** 弹窗可见，标题显示"子组件高级配置"

#### Scenario: 弹窗打开时数据深拷贝
- **WHEN** 弹窗打开
- **THEN** `tempData` 应为 `props.value` 的深拷贝，修改 `tempData` 不应影响 `props.value`

### Requirement: 动态数据源接口配置
用户 SHALL 能够在弹窗中配置动态数据源接口地址（`$datasource` 字段）。

#### Scenario: 输入接口地址
- **WHEN** 用户在"动态数据源接口 (API)"输入框中输入文本
- **THEN** `tempData.$datasource` 实时更新为用户输入的值

#### Scenario: 接口地址占位符提示
- **WHEN** 接口地址输入框为空且获得焦点
- **THEN** 显示占位符文本"请输入获取数据的接口地址，如 /api/v1/dict"

### Requirement: 静态选项列表配置
用户 SHALL 能够在弹窗中配置静态选项列表（`datasource` 字段），每个选项包含 `label`（显示名称）和 `value`（实际值）。

#### Scenario: 显示现有选项列表
- **WHEN** 弹窗打开且 `tempData.datasource` 包含多个选项
- **THEN** 每个选项渲染为一行，包含两个 Input（显示名称、实际值）和一个删除按钮

#### Scenario: 修改选项的显示名称
- **WHEN** 用户修改某个选项的"显示名称 (Label)"输入框
- **THEN** `tempData.datasource[index].label` 更新为用户输入的值

#### Scenario: 修改选项的实际值
- **WHEN** 用户修改某个选项的"实际值 (Value)"输入框
- **THEN** `tempData.datasource[index].value` 更新为用户输入的值

#### Scenario: 添加新选项
- **WHEN** 用户点击"添加一个选项"按钮
- **THEN** `tempData.datasource` 末尾添加一个新项 `{ label: '', value: '' }`

#### Scenario: 删除选项
- **WHEN** 用户点击某个选项的删除按钮
- **THEN** 该选项从 `tempData.datasource` 中移除

#### Scenario: 选项列表滚动
- **WHEN** 选项列表高度超过 300px
- **THEN** 选项列表区域显示垂直滚动条，最大高度为 300px

### Requirement: 弹窗保存与取消
用户 SHALL 能够点击"确认"按钮保存编辑结果，或点击"取消"按钮放弃编辑。

#### Scenario: 点击确认保存
- **WHEN** 用户点击弹窗的"确认"按钮
- **THEN** 调用 `props.onChange(tempData)` 将临时状态写回 AST，弹窗关闭

#### Scenario: 点击取消放弃
- **WHEN** 用户点击弹窗的"取消"按钮或关闭图标
- **THEN** 不调用 `props.onChange`，弹窗关闭，外部表单状态不变

#### Scenario: 点击遮罩层关闭
- **WHEN** 用户点击弹窗外的遮罩层
- **THEN** 不调用 `props.onChange`，弹窗关闭，外部表单状态不变

### Requirement: 弹窗销毁行为
弹窗 SHALL 在关闭时销毁 DOM 节点，避免残留状态影响下次打开。

#### Scenario: 弹窗关闭后销毁
- **WHEN** 弹窗关闭
- **THEN** 弹窗的 DOM 节点被移除，下次打开时重新渲染
