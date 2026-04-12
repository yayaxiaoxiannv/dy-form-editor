## ADDED Requirements

### Requirement: 预览页面支持选项类表单展示

系统应当在预览页面中展示选项类表单组件的演示。

#### Scenario: 加载选项类表单预览页面
- **WHEN** 用户访问 `/preview` 路由
- **THEN** 页面显示单选、多选、单选组等选项类表单组件

### Requirement: 预览页面导入选项类 Mock 数据

系统应当正确导入并使用选项类 Mock 数据。

#### Scenario: 导入 select Mock 数据
- **WHEN** 预览页面加载时
- **THEN** 正确导入 `selectFormSchema`、`selectFormEvents`、`selectFormDefaultValues`

### Requirement: 预览页面支持表单提交

系统应当支持选项类表单的提交功能。

#### Scenario: 用户提交表单
- **WHEN** 用户填写选项类字段并点击提交按钮
- **THEN** 表单数据传递给 `onSubmit` 回调，显示提交成功提示

### Requirement: 预览页面展示提交结果

系统应当在提交后展示结果。

#### Scenario: 显示提交结果
- **WHEN** 表单提交成功后
- **THEN** 页面下方显示提交结果的 JSON 数据
