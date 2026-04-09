# dy-form-editor 项目上下文

## 项目概述

**dy-form-editor** 是一个基于 **React** + **TypeScript** + **Vite** 构建的 **Monorepo** 前端项目，采用 **pnpm workspace** 管理。项目目标是实现一个动态表单编辑器系统，包含两个核心子包：

| 包名 | 端口 | 功能 |
|------|------|------|
| `@dy-form/editor` | 5173 | 表单编辑器核心 |
| `@dy-form/form-preview` | 5174 | 表单预览服务 |

### 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18.3.1 |
| 语言 | TypeScript ~5.8.x |
| 构建工具 | Vite 7.2.4 |
| 路由 | TanStack Router |
| 样式 | TailwindCSS 4.x |
| UI 组件 | Ant Design 4.24.0 |
| 包管理器 | pnpm (workspace) |
| Linting | ESLint 9.x + typescript-eslint |

### 项目结构

```
dy-form-editor/
├── packages/                    # Monorepo 子包
│   ├── editor/                  # 表单编辑器包
│   │   ├── src/
│   │   │   ├── routes/          # TanStack Router 路由
│   │   │   ├── App.tsx
│   │   │   ├── main.tsx
│   │   │   └── routeTree.gen.ts # 自动生成的路由树
│   │   ├── index.html
│   │   ├── package.json
│   │   ├── tsconfig.json
│   │   └── vite.config.ts
│   └── form-preview/            # 表单预览包
│       └── ... (结构同上)
├── openspec/                    # OpenSpec 规范驱动开发
│   ├── changes/                 # 变更管理
│   │   └── archive/             # 已归档变更
│   └── config.yaml
├── public/                      # 根目录静态资源
├── index.html
├── package.json                 # 根工作区配置
├── pnpm-workspace.yaml          # pnpm workspace 定义
├── tsconfig.json                # TypeScript 解决方案配置
├── tsconfig.app.json            # 应用 TS 配置
├── tsconfig.node.json           # Node 相关 TS 配置
└── eslint.config.js             # ESLint Flat Config
```

## 构建与运行

### 开发环境

```bash
# 启动编辑器开发服务器 (端口 5173)
pnpm dev              # 等同于 pnpm run dev:editor
pnpm run dev:editor

# 启动预览服务开发服务器 (端口 5174)
pnpm run dev:preview
```

### 生产构建

```bash
# 构建所有子包
pnpm build

# 单独构建
pnpm run build:editor      # 构建编辑器
pnpm run build:preview     # 构建预览服务
```

### 预览生产构建

```bash
pnpm run preview:editor
pnpm run preview:preview
```

### 代码检查

```bash
pnpm lint    # 并行运行所有子包的 lint
```

## 开发规范

### TypeScript 配置

- **目标环境**: ES2023
- **JSX**: `react-jsx` (React 17+ 新 JSX 转换)
- **模块**: ESNext + bundler 模式
- **严格检查**: 
  - `noUnusedLocals: true`
  - `noUnusedParameters: true`
  - `noFallthroughCasesInSwitch: true`
- **类型检查模式**: 使用 `tsc -b` 进行项目引用构建

### 路由系统

项目使用 **TanStack Router** 进行路由管理：
- 路由文件位于 `src/routes/` 目录
- `routeTree.gen.ts` 为自动生成的路由树文件
- 启用 `autoCodeSplitting` 进行自动代码分割

### ESLint 配置

使用 Flat Config 格式，包含：
- `@eslint/js` 推荐规则
- `typescript-eslint` 推荐规则
- `eslint-plugin-react-hooks` Hooks 规则
- `eslint-plugin-react-refresh` Vite 插件规则

**注意**: 根目录 `eslint.config.js` 中配置 `globalIgnores(['dist', 'packages'])`，子包的 lint 检查在各子包内独立运行。

### 代码风格

- 使用 TypeScript 进行类型检查
- React 组件使用函数式 + Hooks 模式
- 遵循 ESLint 规则进行代码规范化
- 使用 TailwindCSS 进行样式开发

## OpenSpec 规范驱动开发

项目集成了 **OpenSpec** 工具进行规范驱动的开发流程：

```yaml
schema: spec-driven
```

### 工作流程

1. **探索模式** (`openspec-explore`): 探索需求、分析问题、澄清要求
2. **提案模式** (`openspec-propose`): 快速生成完整提案（设计、规范、任务）
3. **实现模式** (`openspec-apply-change`): 执行变更任务
4. **归档模式** (`openspec-archive-change`): 完成变更后归档

变更文件存储在 `openspec/changes/` 目录，已完成的变更归档至 `openspec/changes/archive/`。

## 注意事项

1. **包管理器**: 必须使用 `pnpm`，项目采用 workspace 模式
2. **多包开发**: 两个子包独立运行在不同端口，注意区分
3. **TanStack Router**: 路由由框架自动生成，不要手动修改 `routeTree.gen.ts`
4. **项目状态**: 当前为初始阶段，核心表单编辑器功能待实现
5. **React 版本**: 使用 React 18，注意与 React 19 的 API 差异

## 扩展建议

如需实现动态表单编辑器功能，可考虑：
- 表单 Schema 定义：JSON Schema 或自定义 DSL
- 拖拽构建：dnd-kit 或 react-dnd
- 状态管理：Zustand、Jotai 或 React Context
- 表单验证：React Hook Form、Formik 或 Ant Design Form 内置验证
