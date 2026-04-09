## ADDED Requirements

### Requirement: editor 子项目基础配置
系统 SHALL 提供表单编辑器子项目的基础工程配置。

#### Scenario: 项目初始化
- **WHEN** 开发者进入 /packages/editor 目录
- **THEN** 可以看到标准的 React + TypeScript + Vite 项目结构

#### Scenario: 开发服务器启动
- **WHEN** 执行 `pnpm dev`
- **THEN** Vite 开发服务器在端口 5173 启动并支持 HMR

#### Scenario: 生产构建
- **WHEN** 执行 `pnpm build`
- **THEN** 生成优化后的生产代码到 dist 目录

### Requirement: editor 子项目技术栈
系统 SHALL 使用 React 18 + TailwindCSS V4 作为技术栈。

#### Scenario: React 18 渲染
- **WHEN** 应用启动
- **THEN** 使用 createRoot API 进行渲染

#### Scenario: TailwindCSS 样式
- **WHEN** 组件使用 Tailwind 类名
- **THEN** 样式正确编译并应用到组件

### Requirement: editor 子项目 demo 页面
系统 SHALL 提供一个 demo 页面用于验证工程结构。

#### Scenario: 访问 demo 页面
- **WHEN** 开发者访问编辑器首页
- **THEN** 显示表单编辑器 demo 界面，包含组件面板和画布区域

#### Scenario: 组件拖拽演示
- **WHEN** 开发者拖拽左侧组件到画布
- **THEN** 画布中显示被拖拽的组件
