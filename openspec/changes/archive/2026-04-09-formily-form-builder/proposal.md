## Why

当前 `@dy-form/editor` 子项目处于初始阶段，缺乏核心的表单可视化编排能力。本变更旨在引入 **Formily** + **Designable** 引擎，实现基于 Ant Design v4 组件库的可视化表单设计器，让用户能够通过拖拽方式快速构建和配置复杂表单。

## What Changes

- 新增 Formily 表单引擎依赖（`@formily/core`, `@formily/react`, `@formily/antd`）
- 新增 Designable 可视化编排引擎依赖（`@designable/core`, `@designable/react`, `@designable/formily-antd`）
- 创建表单设计器入口页面，挂载 Designable 引擎实例
- 构建三栏式工作区布局（物料区、画布区、属性面板区）
- 实现 Ant Design v4 组件物料的拖拽生成能力
- 集成表单 Schema 预览与导出功能

## Capabilities

### New Capabilities

- `formily-engine`: Formily 表单引擎集成，提供表单状态管理和验证能力
- `designable-workspace`: Designable 可视化编排工作区，支持拖拽和 AST 编辑
- `antd-v4-materials`: Ant Design v4 组件物料库，提供标准表单控件
- `schema-export`: 表单 Schema 导出能力，支持 JSON 格式输出

### Modified Capabilities

<!-- 无现有能力修改 -->

## Impact

- **依赖新增**: 6 个 Formily/Designable 相关包
- **样式引入**: 需显式引入 `antd/dist/antd.css` 和 `@designable/react/dist/bundle.css`
- **路由新增**: `@dy-form/editor` 新增 `/builder` 路由
- **端口**: 编辑器开发服务器运行在 5173 端口
- **浏览器兼容性**: 需支持 ES2023 环境
