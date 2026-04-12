## Why

当前 `schema2dsl.ts` 中存在多处 `any` 类型使用（函数签名、children 数组、参数等），这违反了 TypeScript 类型安全原则，也无法帮助我们验证表单配置是否与 `@dy-form/components` 包中定义的类型对齐。

此文件是表单转换的核心逻辑，属于**脆弱易变部分**，需要通过严格的类型检查来发现问题。

## What Changes

- 将 `schema2dsl.ts` 中的所有 `any` 类型订正为明确的类型定义
- 使用 `@dy-form/components` 包中已导出的类型来定义函数签名和返回值
- 确保类型系统与表单配置完全对齐，便于在编译时发现潜在问题
- **注意**: 当前 `COMPONENT_TO_TYPE` 映射 (8 种) 与 `TFormBlock['children']` (15 种) 可能存在不匹配，类型检查将帮助发现这些问题

## Capabilities

### New Capabilities
<!-- 此变更不引入新的能力，仅订正现有代码的类型定义 -->

### Modified Capabilities
<!-- 不涉及规范级别的变更，仅代码实现层面的类型订正 -->

## Impact

- **受影响文件**: `packages/editor/src/transformer/schema2dsl.ts`
- **依赖**: `@dy-form/components` 包中的类型定义
- **影响范围**: 仅类型定义变更，不影响运行时行为
- **预期收益**: TypeScript 编译时将暴露类型不匹配问题，有助于发现配置与类型定义的不一致
