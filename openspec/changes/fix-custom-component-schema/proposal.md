## Why

当前 `BusinessCustom` 组件的配置 schema 与 `@dy-form/components` 中定义的 `TCustomComponent` 类型不一致。类型定义中包含的 `$change` 和 `$valid` 字段在配置 schema 中缺失，导致用户无法在编辑器中配置这些重要的事件触发字段。

## What Changes

- **在 `customSchema` 中添加缺失的字段配置**
  - 添加 `$change` 字段配置（触发变更的事件名称）
  - 添加 `$valid` 字段配置（校验触发的事件名称）
- **调整配置分组结构**
  - 将 `$change` 和 `$valid` 放入"高级设置"分组
  - 保持与类型定义的一致性

## Capabilities

### New Capabilities

- N/A

### Modified Capabilities

- `custom-component-schema`: 补全自定义组件的配置 schema，使其与 `TCustomComponent` 类型定义一致

## Impact

- **受影响文件**:
  - `packages/editor/src/materials/BusinessCustom/setting.ts` - 添加缺失的字段配置
- **依赖**: 无新增依赖
- **功能**: 用户可以在编辑器中配置 `$change` 和 `$valid` 事件触发字段
- **兼容性**: 配置与类型定义保持一致，提升开发体验
