# dy-form-editor 项目上下文

## 项目概述

**dy-form-editor** 是一个基于 **React** + **TypeScript** + **Vite** 构建的 **Monorepo** 前端项目，采用 **pnpm workspace** 管理。项目目标是实现一个动态表单编辑器系统，包含三个核心子包：

| 包名 | 端口 | 功能 |
|------|------|------|
| `@dy-form/editor` | 5173 | 表单编辑器核心，基于 Designable + Formily |
| `@dy-form/form-preview` | 5174 | 表单预览服务 |
| `@dy-form/components` | - | 共享表单组件库（桌面端 + 移动端） |

### 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | React 18.3.1 |
| 语言 | TypeScript ~6.0.x |
| 构建工具 | Vite 7.2.4 |
| 路由 | TanStack Router |
| 样式 | TailwindCSS 4.x |
| UI 组件 | Ant Design 4.24+ |
| 表单引擎 | Formily 2.3.7 |
| 低代码设计器 | Designable 1.0.0-beta.45 |
| 包管理器 | pnpm (workspace) |
| Linting | ESLint 9.x + typescript-eslint |
| 测试 | Vitest |

### 项目结构

```
dy-form-editor/
├── packages/                    # Monorepo 子包
│   ├── editor/                  # 表单编辑器包
│   │   ├── src/
│   │   │   ├── components/      # 编辑器组件 (PreviewWidget, SchemaToolbar, setters)
│   │   │   ├── materials/       # 物料组件 (Business 系列 + FormBlock)
│   │   │   ├── routes/          # TanStack Router 路由
│   │   │   ├── transformer/     # Schema 转换器
│   │   │   ├── App.tsx
│   │   │   ├── main.tsx
│   │   │   └── routeTree.gen.ts # 自动生成的路由树
│   │   ├── index.html
│   │   ├── package.json
│   │   └── vite.config.ts
│   ├── form-preview/            # 表单预览包
│   │   └── ...
│   └── form-components/         # 共享组件库
│       ├── src/
│       │   ├── base/            # 基础工具 (SchemaBuilder)
│       │   ├── desktop/         # 桌面端渲染组件
│       │   ├── mobile/          # 移动端渲染组件
│       │   ├── mock/            # Mock 数据
│       │   ├── styles/          # 样式文件
│       │   ├── form-type.d.ts   # 类型定义
│       │   └── index.ts         # 导出入口
│       └── ...
├── openspec/                    # OpenSpec 规范驱动开发
│   ├── changes/                 # 变更管理
│   │   └── archive/             # 已归档变更
│   ├── specs/                   # 规范文件
│   └── config.yaml
├── public/                      # 根目录静态资源
├── index.html
├── package.json                 # 根工作空间配置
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

### 测试

```bash
pnpm test    # 运行 Vitest 测试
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

## 核心模块说明

### Formily + Designable 集成

编辑器基于 **Designable** 低代码设计器框架，配合 **Formily** 表单引擎：

```typescript
// 编辑器依赖
"@designable/core": "1.0.0-beta.45"
"@designable/react": "1.0.0-beta.45"
"@designable/formily-antd": "1.0.0-beta.45"
"@formily/core": "^2.3.7"
"@formily/react": "^2.3.7"
"@formily/antd": "^2.3.7"
```

### 物料组件 (Materials)

编辑器提供以下业务物料组件：

| 物料 | 功能 |
|------|------|
| BusinessInput | 文本输入框 |
| BusinessTextArea | 多行文本框 |
| BusinessNumberInput | 数字输入框 |
| BusinessSelect | 选择器 |
| BusinessRadio | 单选框组 |
| BusinessCheckbox | 复选框组 |
| BusinessDate | 日期选择器 |
| BusinessDateRange | 日期范围选择器 |
| BusinessTime | 时间选择器 |
| BusinessSwitch | 开关 |
| BusinessFileUpload | 文件上传 |
| BusinessTable | 表格 |
| BusinessCustom | 自定义组件 |
| FormBlock | 表单区块 |

### Schema 配置系统

物料组件使用统一的 Schema 配置工厂模式：

- `layoutSchema`: 布局配置（span、layout）
- `formElementSchema`: 表单元素配置（title、name、disabled、hidden）
- `optionSchema`: 选项配置（用于 Select/Radio/Checkbox 等）

### 组件库架构

`@dy-form/components` 包提供：

- **SchemaBuilder**: Schema 构建工具
- **Desktop**: 桌面端渲染组件（基于 Ant Design）
- **Mobile**: 移动端渲染组件
- **Mock**: 表单 Schema 的 Mock 数据生成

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
2. **多包开发**: 三个子包，editor 和 preview 独立运行在不同端口
3. **TanStack Router**: 路由由框架自动生成，不要手动修改 `routeTree.gen.ts`
4. **工作空间依赖**: `@dy-form/editor` 和 `@dy-form/form-preview` 依赖 `@dy-form/components` (workspace:*)
5. **Formily Schema**: 表单配置遵循 Formily JSON Schema 规范

## 扩展建议

如需扩展功能，可考虑：
- 新增物料组件：在 `packages/editor/src/materials/` 下创建新目录
- 新增表单组件：在 `packages/form-components/src/desktop/` 或 `mobile/` 下实现
- 自定义 Schema 配置：参考 `schemaFactory.ts` 的模式
- 表单验证：使用 Formily 内置验证器或自定义 validators
