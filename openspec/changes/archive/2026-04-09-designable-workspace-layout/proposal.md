## Why

第一阶段已完成引擎实例化和基础占位页面，但缺乏 IDE 级别的工作区布局。本变更旨在引入 `@designable/react` 提供的标准布局组件，构建三栏式工作区（物料区、画布区、属性面板区），为后续物料接入和属性配置提供物理空间映射。

## What Changes

- 替换基础占位页面为完整的三栏式工作区布局
- 引入 `StudioPanel`、`CompositePanel`、`Workspace`、`Workbench`、`ViewportPanel`、`SettingsPanel` 等标准布局组件
- 左侧面板支持多 Tab 切换（组件库、大纲树）
- 左右面板支持折叠/展开状态管理
- 画布区接管 DOM 事件，支持拖拽碰撞检测和插入提示线

## Capabilities

### New Capabilities

- `workspace-layout`: 标准 IDE 三栏布局，支持面板折叠和多 Tab 切换
- `viewport-events`: 画布视口事件管理，处理拖拽碰撞检测和插入提示

### Modified Capabilities

- `designable-workspace`: 从占位页面升级为完整工作区，集成标准布局组件

## Impact

- **组件变更**: `builder.tsx` 重构为三栏布局结构
- **样式依赖**: 需引入 `@designable/react/dist/bundle.css`
- **布局结构**: 采用绝对定位和 Flex 响应式收缩
- **状态管理**: 布局组件内部维护折叠/展开状态机
