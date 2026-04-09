## ADDED Requirements

### Requirement: form-preview 子项目基础配置
系统 SHALL 提供表单预览子项目的基础工程配置。

#### Scenario: 项目初始化
- **WHEN** 开发者进入 /packages/form-preview 目录
- **THEN** 可以看到标准的 React + TypeScript + Vite 项目结构

#### Scenario: 开发服务器启动
- **WHEN** 执行 `pnpm dev`
- **THEN** Vite 开发服务器在端口 5174 启动并支持 HMR

#### Scenario: 生产构建
- **WHEN** 执行 `pnpm build`
- **THEN** 生成优化后的生产代码到 dist 目录

### Requirement: form-preview 子项目技术栈
系统 SHALL 使用 React 18 + TailwindCSS V4 作为技术栈。

#### Scenario: React 18 渲染
- **WHEN** 应用启动
- **THEN** 使用 createRoot API 进行渲染

#### Scenario: TailwindCSS 样式
- **WHEN** 组件使用 Tailwind 类名
- **THEN** 样式正确编译并应用到组件

### Requirement: form-preview 子项目 demo 页面
系统 SHALL 提供一个 demo 页面用于验证工程结构。

#### Scenario: 访问 demo 页面
- **WHEN** 开发者访问表单预览首页
- **THEN** 显示表单预览 demo 界面，包含表单配置 JSON 展示和预览区域

#### Scenario: 表单渲染演示
- **WHEN** 开发者在配置区域修改表单配置
- **THEN** 预览区域实时更新显示对应的表单组件
