## ADDED Requirements

### Requirement: pnpm workspace 配置
系统 SHALL 配置 pnpm workspace 以支持多包管理。

#### Scenario: workspace 初始化
- **WHEN** 在 root 目录执行 `pnpm install`
- **THEN** pnpm 识别所有 workspace 子项目并安装依赖

#### Scenario: 子项目依赖隔离
- **WHEN** 子项目声明私有依赖
- **THEN** 依赖仅安装在子项目的 node_modules 中

#### Scenario: 共享依赖提升
- **WHEN** 多个子项目使用相同版本的依赖
- **THEN** pnpm 将依赖提升到 root 级别的 .pnpm 目录
