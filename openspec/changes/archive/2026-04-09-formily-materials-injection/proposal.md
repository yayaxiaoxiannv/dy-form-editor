## Why

第二阶段已完成三栏式工作区布局，但左侧物料区和中间画布区仍是占位文本。本变更旨在注入 `@designable/formily-antd` 提供的标准 Ant Design 物料，实现真正的拖拽表单构建能力，并实现 AST 大纲树视图。

## What Changes

- 在左侧物料区注入 `ResourceWidget`，展示可拖拽的 Ant Design 组件物料
- 在中间画布区使用 `ComponentTreeWidget` 替代占位 div，根据 AST 渲染真实组件
- 实现大纲树视图，展示表单组件的层级结构
- 添加更多标准物料（Input、Select、Radio、Checkbox、DatePicker、FormLayout 等）
- 物料按功能分组展示（基础输入、选择类、布局类等）

## Capabilities

### New Capabilities

- `material-registry`: 物料注册与分类展示，支持多组物料面板
- `component-rendering`: 基于 AST 的组件渲染，将 Schema 转换为真实 UI 组件
- `outline-tree`: AST 大纲树视图，展示组件层级关系和快速定位

### Modified Capabilities

- `antd-v4-materials`: 从规范定义升级为实际可用的拖拽物料

## Impact

- **组件变更**: `builder.tsx` 引入 `ResourceWidget`、`ComponentTreeWidget`、`TreeWidget`
- **依赖使用**: 开始使用 `@designable/formily-antd` 导出的物料组件
- **渲染逻辑**: 画布区从静态占位变为动态 AST 渲染
- **交互能力**: 支持拖拽物料到画布、大纲树节点选中联动
