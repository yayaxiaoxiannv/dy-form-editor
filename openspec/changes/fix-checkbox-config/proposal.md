## Why

复选框组件（BusinessCheckbox）的属性配置面板缺少大量必要字段，导致用户无法在编辑器中配置组件的关键属性。当前复选框与选择器（BusinessSelect）功能相似，但配置完整性差距明显，影响了表单编辑器的用户体验和配置一致性。

## What Changes

- **修复复选框配置缺失问题**：补充复选框组件缺失的基础配置字段
- **统一选项类组件配置规范**：使复选框与选择器、单选框的配置保持一致
- **保留复选框特有配置**：确保"启用全选"（useCheckAll）字段正常显示

## Capabilities

### New Capabilities
<!-- 无新增能力，仅修复现有组件配置 -->

### Modified Capabilities
<!-- 修改现有组件的配置规范 -->
- `checkbox-component-config`: 补充复选框组件的设计器配置属性，使其与选项类组件（select、radio）保持一致

## Impact

- **受影响组件**: `packages/editor/src/materials/BusinessCheckbox/setting.ts`
- **参考组件**: `packages/editor/src/materials/BusinessSelect/setting.ts`
- **影响范围**: 表单编辑器中复选框组件的属性配置面板
- **向后兼容**: ✅ 完全兼容，仅新增配置字段，不影响现有功能
