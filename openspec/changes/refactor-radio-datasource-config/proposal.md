## Why

当前 `BusinessRadio` 组件的静态数据配置是独立实现的，与 `BusinessSelect` 和 `BusinessCheckbox` 使用的 `optionSchema.dataGroup` 不一致。需要统一配置模式，让 `radio` 复用 `optionSchema.dataGroup`，保持组件间的一致性。

## What Changes

- **修改** `BusinessRadio/index.tsx`：移除独立的 `radioSchema` 定义
- **复用** `optionSchema`：让 `BusinessRadio` 使用 `optionSchema.basicGroup` 和 `optionSchema.dataGroup`
- **移除** `mode` 字段：`radio` 不需要选择模式配置（与 `select` 不同）

## Capabilities

### New Capabilities

### Modified Capabilities
- `business-radio`: 静态数据配置从独立实现改为复用 `optionSchema.dataGroup`

## Impact

- **组件**: 修改 `packages/editor/src/materials/BusinessRadio/index.tsx`
- **Schema**: `radioSchema` 被移除，改用 `optionSchema`
- **行为**: `BusinessRadio` 的配置面板结构与 `BusinessCheckbox` 保持一致
