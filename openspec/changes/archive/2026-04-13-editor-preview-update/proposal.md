## Why

当前编辑器的预览功能使用 Formily 原生组件进行预览，与真实的 `@dy-form/components` 组件库存在差异，导致预览效果与实际运行效果不一致。同时，工具栏中的"查看 schema"功能使用频率低，占用界面空间。需要优化预览体验，提升编辑器的实用性和界面简洁度。

## What Changes

- **移除工具栏中的"查看 Schema"按钮及对应弹窗功能**
  - 删除"查看 Schema"按钮
  - 移除相关的导出弹窗逻辑
  - 保留"查看业务 DSL"功能（用于开发者调试）
- **重构预览弹窗，对接真实的 `@dy-form/components` 组件库**
  - 预览弹窗尺寸加大（从 800px 改为 1200px）
  - 使用 `DynamicForm` 和 `MobileDynamicForm` 组件替代原有的 `PreviewWidget`
  - 参考 `form-preview` 项目的 preview 和 mobile 页面实现
- **优化移动端预览体验**
  - 移动端预览时缩小宽度并居中显示（max-w-md）
  - 采用卡片式布局，更贴近真实移动端效果
- **保留视口切换功能**
  - 保留 PC 端/移动端切换按钮
  - 切换逻辑集成到预览弹窗内部

## Capabilities

### New Capabilities

- `real-component-preview`: 使用真实的 `@dy-form/components` 组件库进行表单预览，支持 PC 端和移动端两种渲染模式

### Modified Capabilities

- N/A

## Impact

- **受影响文件**:
  - `packages/editor/src/components/SchemaToolbar.tsx` - 移除查看 Schema 功能，重构预览逻辑
  - `packages/editor/src/components/PreviewWidget.tsx` - 可能被替代或移除
- **依赖**: `@dy-form/components` (已在项目中)
- **样式**: 需要调整预览弹窗的宽度和移动端预览的居中布局
- **功能**: 预览功能将更贴近真实运行效果，但失去直接查看 Formily Schema 的能力（仍保留 DSL 查看）
