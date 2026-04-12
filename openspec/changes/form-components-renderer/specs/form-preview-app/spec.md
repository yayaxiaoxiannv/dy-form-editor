## ADDED Requirements

### Requirement: 预览页面路由
系统 SHALL 在 `form-preview` 包中创建一个独立的预览页面路由，用于展示表单渲染效果。

#### Scenario: 访问预览页面
- **WHEN** 用户访问 `/preview` 路由
- **THEN** 系统 SHALL 渲染 `form-preview` 应用的根组件

### Requirement: Schema 加载
预览页面 SHALL 支持加载一个示例 schema 并传递给 `DynamicForm` 组件。

#### Scenario: 加载内置示例 schema
- **WHEN** 预览页面初始化
- **THEN** 系统 SHALL 使用一个硬编码的示例 schema（包含 text、number、textArea 等类型）

#### Scenario: 渲染表单
- **WHEN** schema 传递给 `DynamicForm` 组件
- **THEN** 系统 SHALL 渲染完整的可交互表单

### Requirement: 表单提交处理
预览页面 SHALL 处理表单提交事件并展示提交结果。

#### Scenario: 成功提交
- **WHEN** 用户填写所有必填字段并点击提交按钮
- **THEN** 系统 SHALL 弹出提示框显示提交的 JSON 数据

#### Scenario: 校验失败
- **WHEN** 用户未填写必填字段并提交
- **THEN** 系统 SHALL 显示错误提示并阻止提交

### Requirement: 事件演示
预览页面 SHALL 演示事件联动功能，展示 `$change` 事件的实际效果。

#### Scenario: 联动演示
- **WHEN** 示例 schema 包含 `$change` 事件（如：修改单价自动计算总价）
- **THEN** 系统 SHALL 实时响应并更新关联字段的值
