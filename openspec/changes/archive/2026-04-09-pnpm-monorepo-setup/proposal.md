## Why

当前项目为单一 React 应用，无法支持多包协作开发模式。为了更好地区分表单编辑器 (editor) 和表单预览 (form-preview) 功能，需要改造为 pnpm monorepo 架构，实现代码复用、独立构建和更好的工程化管理。

## What Changes

- **移除 root 级别的 React 相关依赖**，将依赖下沉到子项目
- **新增 pnpm workspace 配置**，建立 monorepo 工程结构
- **新增共享依赖包**：antd v4、tanstack/react-router、vite 供所有子项目使用
- **创建 /packages/editor 子项目**：React 18 + TailwindCSS V4，表单编排功能
- **创建 /packages/form-preview 子项目**：React 18 + TailwindCSS V4，表单演示功能
- **为两个子项目分别编写 demo 页面**，验证工程结构正确性

## Capabilities

### New Capabilities

- `pnpm-workspace`: pnpm workspace 配置能力，支持多包管理和依赖共享
- `editor-package`: 表单编辑器子项目，支持表单可视化编排和配置
- `form-preview-package`: 表单预览子项目，支持表单渲染和演示
- `shared-dependencies`: 统一依赖管理，antd v4、tanstack/react-router、vite 等共享依赖

### Modified Capabilities

<!-- 无现有能力修改 -->

## Impact

- **项目结构**: 从单一项目变为 monorepo 结构，新增 /packages 目录
- **构建流程**: 需要使用 pnpm 的 workspace 命令进行构建和开发
- **依赖管理**: 从 npm/yarn 切换到 pnpm，需要安装 pnpm
- **开发体验**: 支持独立开发子项目，也支持全局构建
- **BREAKING**: root 级别的 React 依赖被移除，原有 src 目录代码需要迁移
