## ADDED Requirements

### Requirement: 导入 DSL 入口

系统 SHALL 在编辑器工具栏提供"导入 DSL"功能入口。

#### Scenario: 显示导入按钮

- **WHEN** 用户打开表单编辑器页面
- **THEN** 工具栏显示"导入"按钮，与"查看业务 DSL"、"渲染预览"按钮并列

#### Scenario: 打开导入弹窗

- **WHEN** 用户点击"导入"按钮
- **THEN** 系统弹出模态框，包含大文本输入框和"确定"/"取消"按钮

### Requirement: DSL 粘贴导入

系统 SHALL 支持用户通过剪贴板粘贴 DSL JSON 文本进行导入。

#### Scenario: 成功导入有效 DSL

- **WHEN** 用户在文本框中输入有效的 DSL JSON 并点击"确定"
- **THEN** 系统解析 DSL 并转换为 TreeNode，替换当前画布内容，显示"导入成功"提示

#### Scenario: 导入非法 JSON 格式

- **WHEN** 用户输入的文本不是合法的 JSON 格式
- **THEN** 系统显示错误提示"JSON 格式非法，解析失败"，不执行导入操作

#### Scenario: 导入不支持的 DSL 结构

- **WHEN** 用户输入的 JSON 格式正确但包含不支持的组件类型
- **THEN** 系统导入支持的组件，在控制台输出警告，显示"部分组件不支持"提示

### Requirement: 导入错误处理

系统 SHALL 提供清晰的导入错误提示。

#### Scenario: JSON 解析错误

- **WHEN** DSL JSON 解析失败
- **THEN** 系统使用 `message.error()` 显示错误信息，保持弹窗打开允许用户修改

#### Scenario: 空 DSL 处理

- **WHEN** 用户输入空字符串或空数组
- **THEN** 系统清空当前画布，显示成功提示
