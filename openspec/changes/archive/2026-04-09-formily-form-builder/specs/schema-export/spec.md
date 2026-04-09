## ADDED Requirements

### Requirement: 表单 Schema 实时预览
系统 SHALL 提供表单 Schema 的实时预览功能，以 JSON 格式展示当前表单结构。

#### Scenario: Schema 预览显示
- **WHEN** 用户点击预览按钮或切换到预览模式
- **THEN** 显示当前表单的 Formily JSON Schema，格式化为可读的 JSON

### Requirement: Schema 导出功能
系统 SHALL 支持将表单 Schema 导出为 JSON 文件，供其他系统消费或存储。

#### Scenario: 导出 JSON 文件
- **WHEN** 用户点击导出按钮
- **THEN** 下载包含完整表单 Schema 的 JSON 文件，文件名为 `form-schema.json`

### Requirement: Schema 数据格式
系统 SHALL 使用 Formily JSON Schema v2 格式导出，包含 `type`、`properties`、`x-component`、`x-decorator` 等字段。

#### Scenario: Schema 格式正确性
- **WHEN** 导出的 Schema 被导入到其他 Formily 应用
- **THEN** Schema 可被正确解析和渲染
