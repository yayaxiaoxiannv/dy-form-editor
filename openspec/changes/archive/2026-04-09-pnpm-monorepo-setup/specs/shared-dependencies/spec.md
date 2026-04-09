## ADDED Requirements

### Requirement: 共享依赖配置
系统 SHALL 在 root 级别配置共享依赖供所有子项目使用。

#### Scenario: antd v4 共享
- **WHEN** 子项目安装 antd 依赖
- **THEN** 使用 root 级别统一的 antd v4 版本

#### Scenario: tanstack/react-router 共享
- **WHEN** 子项目使用路由功能
- **THEN** 使用 @tanstack/react-router 和 @tanstack/react-router-with-query

#### Scenario: vite 共享
- **WHEN** 子项目执行构建命令
- **THEN** 使用 root 级别统一的 vite 版本

### Requirement: TypeScript 配置共享
系统 SHALL 提供可复用的 TypeScript 配置。

#### Scenario: tsconfig 引用
- **WHEN** 子项目配置 TypeScript
- **THEN** 可以引用 root 级别的 tsconfig 基础配置

### Requirement: ESLint 配置共享
系统 SHALL 提供可复用的 ESLint 配置。

#### Scenario: lint 命令执行
- **WHEN** 执行 `pnpm lint`
- **THEN** 所有子项目使用统一的 ESLint 规则
