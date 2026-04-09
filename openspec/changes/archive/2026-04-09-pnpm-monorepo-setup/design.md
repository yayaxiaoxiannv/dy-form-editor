## Context

当前项目为基于 Vite + React 19 的单一应用，使用 TypeScript 和 ESLint 进行开发规范约束。项目处于初始阶段，使用 Vite 官方模板，尚未实现表单编辑器功能。

为了支持更复杂的业务需求，需要将项目改造为 monorepo 架构，以便：
- 分离表单编辑器 (editor) 和表单预览 (form-preview) 为独立子项目
- 实现公共依赖的统一管理
- 支持独立的开发、构建和部署流程

**约束条件：**
- 使用 pnpm 作为包管理器（pnpm workspace）
- 子项目使用 React 18（而非 root 原有的 React 19）
- UI 组件库使用 antd v4
- 路由使用 tanstack/react-router
- 样式使用 TailwindCSS V4

## Goals / Non-Goals

**Goals:**
- 建立 pnpm workspace monorepo 工程结构
- root 级别仅保留 workspace 配置和共享依赖
- editor 子项目：React 18 + TailwindCSS V4，包含 demo 页面
- form-preview 子项目：React 18 + TailwindCSS V4，包含 demo 页面
- 配置共享依赖：antd v4、@tanstack/react-router、vite
- 两个子项目都能独立运行和构建

**Non-Goals:**
- 不实现具体的表单编排业务逻辑
- 不实现具体的表单渲染业务逻辑
- 不迁移原有 src 目录的代码（后续处理）
- 不配置 CI/CD 流程

## Decisions

### 1. Monorepo 结构选择

**决策**: 使用 `/packages` 目录存放子项目

**理由:**
- pnpm workspace 的标准约定
- 清晰区分包和业务项目
- 便于未来扩展更多子项目

**替代方案:**
- `/apps` + `/packages` 分离：适用于区分应用和库，但当前两个子项目都是应用，暂不需要

### 2. React 版本选择

**决策**: 子项目使用 React 18 而非 React 19

**理由:**
- React 18 更稳定，生态更成熟
- antd v4 对 React 18 支持更好
- 降低初期开发风险

### 3. 路由方案

**决策**: 使用 @tanstack/react-router

**理由:**
- 类型安全的路由方案
- 与 TypeScript 深度集成
- 支持代码分割和预加载

### 4. 样式方案

**决策**: TailwindCSS V4

**理由:**
- 原子化 CSS，开发效率高
- V4 版本性能更好
- 与 React 组件配合良好

## Risks / Trade-offs

**[依赖版本冲突]** → 使用 pnpm 的 overrides 配置锁定版本

**[子项目间代码复用]** → 未来可考虑提取公共包到 /packages/shared

**[开发服务器端口冲突]** → 为每个子项目配置不同的端口（editor: 5173, form-preview: 5174）

**[构建产物体积]** → 后续可配置代码分割和按需加载

## Open Questions

- 是否需要配置统一的 TypeScript 配置包？
- 是否需要添加 Vitest 作为统一测试框架？
- 是否需要配置 changesets 进行版本管理？
