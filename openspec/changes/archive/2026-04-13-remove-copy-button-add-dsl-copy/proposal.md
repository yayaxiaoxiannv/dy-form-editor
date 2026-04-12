## Why

当前工具栏中的"复制代码"按钮独立存在，占用工具栏空间，且复制的是 Formily Schema 格式，与开发者查看业务 DSL 的需求不一致。将复制功能整合到"查看业务 DSL"弹窗中，可以：
- 减少工具栏按钮数量，简化界面
- 复制功能与 DSL 查看场景更匹配，用户体验更流畅
- 复制操作更明确（复制当前看到的 DSL 内容）

## What Changes

- **移除工具栏中的"复制代码"按钮**
  - 删除"复制代码"按钮
  - 移除 `handleCopy` 函数及相关逻辑
- **在"查看业务 DSL"弹窗中添加复制图标按钮**
  - 在弹窗标题栏右侧添加复制 icon 按钮
  - 点击复制弹窗中显示的 DSL 代码
  - 复制成功后显示提示信息
- **保留导入功能**
  - 导入功能仍然保留在工具栏中

## Capabilities

### New Capabilities

- `dsl-copy-button`: 在查看业务 DSL 弹窗中集成复制功能，支持一键复制 DSL 代码

### Modified Capabilities

- N/A

## Impact

- **受影响文件**:
  - `packages/editor/src/components/SchemaToolbar.tsx` - 移除复制按钮，在 DSL 弹窗中添加复制 icon
- **依赖**: 无新增依赖（使用已有的 antd 图标和 message 组件）
- **功能**: 复制功能从工具栏移至 DSL 弹窗内，复制目标从 Schema 改为 DSL 代码
- **用户体验**: 工具栏更简洁，复制功能与查看 DSL 场景整合
