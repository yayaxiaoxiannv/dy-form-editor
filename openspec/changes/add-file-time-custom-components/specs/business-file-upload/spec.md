## ADDED Requirements

### Requirement: 文件上传组件 (BusinessFileUpload)

系统应提供文件上传组件，允许用户上传文件并配置文件类型、多文件上传、最大数量等约束。

#### Scenario: 在设计器中拖拽添加文件上传组件
- **WHEN** 用户从资源面板拖拽"文件上传"组件到画布
- **THEN** 画布中添加一个文件上传组件，显示配置表单

#### Scenario: 配置文件类型
- **WHEN** 用户在配置面板设置 accept 类型（如 image/*, .pdf 等）
- **THEN** 组件在预览和运行时应该只允许选择指定类型的文件

#### Scenario: 配置多文件上传
- **WHEN** 用户启用 multiple 选项
- **THEN** 组件应该允许同时选择多个文件

#### Scenario: 配置最大数量
- **WHEN** 用户设置 maxCount 值
- **THEN** 组件应该限制用户上传的文件数量不超过该值

#### Scenario: DSL 转换
- **WHEN** 表单保存时
- **THEN** 文件上传组件应正确转换为 `TFileUpload` 类型的 DSL
