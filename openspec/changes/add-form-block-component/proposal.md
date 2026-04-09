## Why

当前表单编辑器的物料区仅提供了基础输入、选择、日期时间和布局组件，但缺少业务场景中最常用的**容器组件**。用户无法将相关字段组织成逻辑区块，导致复杂表单的结构混乱、可读性差。我们需要添加 `FormBlock` 容器组件，让用户能够创建具有 24 栏网格布局的业务区块，实现表单的结构化分组。

## What Changes

- **新增 FormBlock 容器组件**
  - 基于 CSS Grid 实现 24 栏网格布局系统
  - 支持 PC 端和移动端响应式布局
  - 暴露 `id`、`name`、`title` 三个配置项
  - 可作为容器拖入其他组件
  
- **新增"标准组件"物料分组**
  - 在左侧物料区最前面添加新的 CompositePanel.Item
  - 将 FormBlock 注册到该分组下
  - 保持现有物料分组的顺序不变

- **新增子元素 span 配置能力**
  - 子组件可通过 `span` 属性配置在网格中占据的栏数
  - PC 端支持：8 / 12 / 24 三种布局参数
  - 移动端支持：12 / 24 两种布局参数
  - 通过 CSS 媒体查询自动响应，无需手动切换

## Capabilities

### New Capabilities

- `form-block-component`: FormBlock 容器组件的核心实现，包括视图层、行为规约、初始资源
- `standard-materials-panel`: "标准组件"物料分组，用于展示自定义容器组件
- `grid-span-config`: 子元素的网格占位配置能力，支持响应式布局
- `viewport-switch`: 设计器和预览组件的视口切换功能（PC 端/移动端）

### Modified Capabilities

- 无（不修改现有物料的行为规约，仅新增组件和分组）

## Impact

**新增文件**:
- `packages/editor/src/materials/FormBlock/index.tsx` - FormBlock 组件定义
- `packages/editor/src/materials/FormBlock/styles.css` - FormBlock 样式（可选）

**修改文件**:
- `packages/editor/src/routes/builder.tsx` - 添加"标准组件"分组并注册 FormBlock

**依赖**:
- 无新增外部依赖，使用现有的 `@designable/core` 和 `@designable/react`

**兼容性**:
- 向后兼容，不影响现有组件的使用
- 现有表单的 Schema 无需迁移
