## ADDED Requirements

### Requirement: TableColumnSetter 自定义设置器

系统 SHALL 提供一个自定义的表格列配置弹窗设置器，用于在宽敞的 Modal 界面中配置 BusinessTable 的列属性和子组件。

#### Scenario: 打开配置弹窗
- **WHEN** 用户点击"配置数据列"按钮
- **THEN** 系统 SHALL 打开一个宽度为 800px 的 Modal，显示当前列配置的表格

#### Scenario: 添加新列
- **WHEN** 用户点击"添加新列"按钮
- **THEN** 系统 SHALL 在列配置表格中添加一行空数据，包含默认值（title: '', name: '', type: 'text'）

#### Scenario: 编辑列标题
- **WHEN** 用户在列配置表格中修改"列标题"输入框
- **THEN** 系统 SHALL 实时更新临时数据，保存后同步到 AST

#### Scenario: 编辑字段名
- **WHEN** 用户在列配置表格中修改"字段名 (Name)"输入框
- **THEN** 系统 SHALL 实时更新临时数据，保存后同步到 AST

#### Scenario: 修改控件类型
- **WHEN** 用户在下拉框中选择控件类型（文本输入/下拉选择/日期选择）
- **THEN** 系统 SHALL 更新该列的 type 属性，保存后同步到 AST

#### Scenario: 删除列配置
- **WHEN** 用户点击删除按钮并确认
- **THEN** 系统 SHALL 从临时数据中移除该列，保存后同步到 AST

#### Scenario: 保存配置
- **WHEN** 用户点击 Modal 的"确定"按钮
- **THEN** 系统 SHALL 调用 `props.onChange(tempColumns)` 将临时数据写回 AST，并关闭 Modal

#### Scenario: 取消配置
- **WHEN** 用户点击 Modal 的"取消"按钮或关闭按钮
- **THEN** 系统 SHALL 丢弃临时数据，不修改 AST，关闭 Modal

### Requirement: TableColumnSetter 注册和使用

系统 SHALL 在 builder.tsx 中注册 TableColumnSetter 组件，并在 tableSchema 中使用它替代默认的 ArrayItems。

#### Scenario: 组件注册
- **WHEN** 应用启动时
- **THEN** 系统 SHALL 通过 `SettingsForm.registerBuiltinComponents({ TableColumnSetter })` 注册自定义设置器

#### Scenario: Schema 中使用
- **WHEN** 用户在画布中选中 BusinessTable 组件
- **THEN** 右侧配置面板的"列与子组件配置"项 SHALL 显示为"配置数据列 (N 列)"按钮，而非冗长的数组列表
