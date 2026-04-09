## 1. 配置 pnpm Workspace

- [x] 1.1 创建 pnpm-workspace.yaml 文件，配置 packages 模式
- [x] 1.2 更新 root package.json，移除 React 相关依赖，添加 workspace 配置
- [x] 1.3 创建共享依赖配置：antd v4、@tanstack/react-router、vite

## 2. 创建 editor 子项目

- [x] 2.1 创建 /packages/editor 目录结构
- [x] 2.2 配置 editor 的 package.json（React 18 + TailwindCSS V4）
- [x] 2.3 配置 editor 的 vite.config.ts
- [x] 2.4 配置 editor 的 TypeScript 配置
- [x] 2.5 配置 editor 的 TailwindCSS V4
- [x] 2.6 创建 editor 的入口文件 main.tsx 和 App.tsx
- [x] 2.7 创建 editor 的 demo 页面（组件拖拽演示）
- [x] 2.8 配置 editor 的 index.html

## 3. 创建 form-preview 子项目

- [x] 3.1 创建 /packages/form-preview 目录结构
- [x] 3.2 配置 form-preview 的 package.json（React 18 + TailwindCSS V4）
- [x] 3.3 配置 form-preview 的 vite.config.ts
- [x] 3.4 配置 form-preview 的 TypeScript 配置
- [x] 3.5 配置 form-preview 的 TailwindCSS V4
- [x] 3.6 创建 form-preview 的入口文件 main.tsx 和 App.tsx
- [x] 3.7 创建 form-preview 的 demo 页面（表单配置和预览演示）
- [x] 3.8 配置 form-preview 的 index.html

## 4. 配置根项目脚本

- [x] 4.1 配置 root package.json 的 dev、build、lint 脚本
- [x] 4.2 验证 pnpm install 能正确安装所有依赖
- [x] 4.3 验证 pnpm dev 能同时启动两个子项目的开发服务器

## 5. 验证和清理

- [x] 5.1 验证 editor 子项目能正常运行并显示 demo 页面
- [x] 5.2 验证 form-preview 子项目能正常运行并显示 demo 页面
- [x] 5.3 验证两个子项目都能成功构建
- [x] 5.4 运行 ESLint 检查代码规范
- [x] 5.5 清理原有 src 目录（可选，或保留待后续迁移）
