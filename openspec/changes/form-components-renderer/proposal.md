## Why

在之前的任务中，我们已经通过 `editor` 项目完成了动态表单的配置和 schema 导出功能。现在需要实现客户端的表单渲染能力，将 schema 转换为实际可交互的表单界面。这是动态表单系统的核心环节，完成后可形成完整的"配置 - 渲染"闭环。

## What Changes

- **新增** `@dy-form/components` 包的桌面端渲染能力（`/src/desktop`）
- **新增** 基于 Ant Design V4 + Less 的表单组件渲染器
- **新增** 表单渲染核心框架：registry 注册机制、容器组件、事件系统
- **新增** 首个基础组件：文本输入组件（DInput）
- **新增** form-preview 页面的预览功能
- **预留** 移动端皮肤架构（`/src/mobile`，后续实现）

## Capabilities

### New Capabilities

- `desktop-renderer`: 桌面端表单渲染框架，包括组件注册、递归渲染、事件联动
- `component-text`: 文本类组件（DInput、DNumberInput、DTextArea）的 Ant Design V4 实现
- `form-preview-app`: 用于预览表单 schema 的独立应用页面

### Modified Capabilities

- `form-schema`: 扩展类型定义以支持 Ant Design V4 组件属性（在 form-type.d.ts 中补充）

## Impact

- **依赖新增**: `antd@^4.x`、`lodash-es`（用于深层路径访问）
- **影响项目**: 
  - `packages/form-components`: 新增核心渲染逻辑
  - `packages/form-preview`: 新增预览页面
- **技术栈**: 从 antd-mobile/shadcn/ui 转换为 Ant Design V4 + Less
- **架构**: 保持与参考代码相同的正交设计（schema 定义与渲染器分离）
