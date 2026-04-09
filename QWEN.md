# dy-form-editor 项目上下文

## 项目概述

**dy-form-editor** 是一个基于 **React 19** + **TypeScript** + **Vite** 构建的前端项目。项目名称暗示其目标是实现一个动态表单编辑器（目前处于初始阶段，使用 Vite 官方模板）。

### 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 19.2.4 |
| 语言 | TypeScript 6.0.x |
| 构建工具 | Vite 8.0.4 |
| 包管理器 | pnpm |
| Linting | ESLint 9.x + typescript-eslint |

### 项目结构

```
dy-form-editor/
├── public/              # 静态资源目录
│   ├── favicon.svg      # 网站图标
│   └── icons.svg        # SVG 图标集合
├── src/                 # 源代码目录
│   ├── assets/          # 静态资源（图片等）
│   ├── App.tsx          # 主应用组件
│   ├── App.css          # 应用样式
│   ├── main.tsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 入口
├── vite.config.ts       # Vite 配置
├── tsconfig.json        # TypeScript 配置（引用模式）
├── tsconfig.app.json    # 应用 TS 配置
├── tsconfig.node.json   # Node 相关 TS 配置
├── eslint.config.js     # ESLint 配置（Flat Config）
└── package.json         # 项目依赖与脚本
```

## 构建与运行

### 开发环境

```bash
pnpm dev          # 启动 Vite 开发服务器（HMR 热更新）
```

### 生产构建

```bash
pnpm build        # TypeScript 编译 + Vite 打包
pnpm preview      # 预览生产构建结果
```

### 代码检查

```bash
pnpm lint         # 运行 ESLint
```

## 开发规范

### TypeScript 配置要点

- **目标环境**: ES2023
- **JSX**: `react-jsx` (React 17+ 新 JSX 转换)
- **模块**: ESNext + bundler 模式
- **严格检查**: 启用 `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`

### ESLint 配置

使用 Flat Config 格式，包含：
- `@eslint/js` 推荐规则
- `typescript-eslint` 推荐规则
- `eslint-plugin-react-hooks` Hooks 规则
- `eslint-plugin-react-refresh` Vite 插件规则

### 代码风格

- 使用 TypeScript 进行类型检查
- React 组件使用函数式 + Hooks 模式
- 遵循 ESLint 规则进行代码规范化

## 注意事项

1. **包管理器**: 项目使用 `pnpm`，请确保使用 `pnpm` 而非 `npm`/`yarn`
2. **React 版本**: 使用 React 19，注意新特性（如 `use` 钩子等）
3. **Vite 版本**: 使用 Vite 8，配置语法可能与传统 Webpack 不同
4. **项目状态**: 当前为 Vite 官方模板的初始状态，尚未实现表单编辑器功能

## 扩展建议

如需实现动态表单编辑器功能，可考虑：
- 表单组件库：Ant Design、MUI、或自定义组件
- 状态管理：Zustand、Jotai 或 React Context
- 表单验证：React Hook Form、Formik
- Schema 定义：JSON Schema 或自定义 DSL
