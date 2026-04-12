## Why

当前 `Business*` 组件的配置 schema 分散在 `schemaFactory.ts` 中，导致：
1. `schemaFactory.ts` 文件越来越大，难以维护
2. 组件配置与组件实现分离，不利于理解和修改
3. 与新的组件开发模式（`setting.ts` 独立管理）不一致

需要将现有组件的配置抽取到各自的 `setting.ts` 文件中，统一组件结构。

## What Changes

- 将 7 个现有 Business 组件的配置从 `schemaFactory.ts` 迁移到各自的 `setting.ts`
- 更新组件导入路径
- 保持 `schemaFactory.ts` 仅作为导出聚合（或逐步废弃）
- **BREAKING**: 组件配置文件的导入路径发生变化

## Capabilities

### New Capabilities
<!-- 此变更不引入新的能力，仅重构现有配置的组织结构 -->

### Modified Capabilities
<!-- 不涉及规范级别的变更 -->

## Impact

- **修改文件**:
  - `packages/editor/src/materials/BusinessInput/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessSelect/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessRadio/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessCheckbox/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessDate/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessDateRange/setting.ts` (新建)
  - `packages/editor/src/materials/BusinessTable/setting.ts` (新建)
  - `packages/editor/src/materials/Business*/index.tsx` (更新导入)
  - `packages/editor/src/materials/schemaFactory.ts` (可选：保留或废弃)

- **影响范围**: 仅内部重构，不影响运行时行为
