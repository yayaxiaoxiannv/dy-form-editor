## Why

当前 CustomInput 组件在每个组件的 Behavior 中重复书写 JSON Schema，导致配置项冗余且难以维护。本变更引入**配置工厂模式（Schema Factory）**，通过 TypeScript 接口继承树在运行时映射为 JSON Schema 的组合，实现配置的统一管理和复用。

## What Changes

- **新增** `src/materials/schemaFactory.ts`：Schema 工厂模块，定义可组合的基础配置 Schema
- **新增** `src/materials/BusinessInput/index.tsx`：新的单行文本业务组件，采用 Schema 工厂模式
- **删除** `src/materials/CustomInput/`：移除旧的 CustomInput 组件（功能已被 BusinessInput 替代）
- **修改** `src/routes/builder.tsx`：注册 BusinessInput 组件，替换 CustomInput

## Capabilities

### New Capabilities
- `schema-factory`: 配置工厂模式，通过接口继承和对象展开实现 Schema 复用
- `business-input`: 单行文本业务组件，支持 title、name、placeholder、span、layout 等配置

### Modified Capabilities
<!-- 无现有能力修改 -->

## Impact

- **代码影响**：删除 CustomInput 相关文件，新增 BusinessInput 和 schemaFactory
- **架构影响**：引入 Schema Factory 模式，为后续其他业务组件（如 NumberPicker、Select 等）提供统一的配置管理方案
- **依赖影响**：无外部依赖变更，仅内部架构调整
- **兼容性**：**BREAKING** - 使用 CustomInput 的表单需要迁移到 BusinessInput
