## Context

当前项目中，`BusinessSelect` 和 `BusinessCheckbox` 都复用 `optionSchema` 的 `basicGroup` 和 `dataGroup`，保持静态数据配置的一致性。但 `BusinessRadio` 使用自己独立的 `radioSchema`，其 `dataGroup` 实现与 `optionSchema.dataGroup` 不同：

**差异点**:
- `optionSchema.dataGroup`: 使用 `ArrayItems.Item` 的垂直布局，内部字段使用 `FormItem` 包装
- `radioSchema.dataGroup`: 使用 `Space` 布局，内部字段直接使用 `Input`，无 `FormItem` 包装

这导致：
1. **配置体验不一致**：`radio` 的选项配置 UI 与 `select`/`checkbox` 不同
2. **维护成本高**：修改静态数据配置时需要同时修改多处
3. **功能缺失**：`radioSchema` 没有复用 `optionSchema` 的 `basicGroup`，缺少 `mode` 和 `$datasource` 配置

## Goals / Non-Goals

**Goals:**
- 让 `BusinessRadio` 复用 `optionSchema.basicGroup` 和 `optionSchema.dataGroup`
- 移除 `radio` 不需要的 `mode` 字段（因为单选框固定为单选）
- 保持 `radio` 的配置面板结构与 `checkbox` 一致

**Non-Goals:**
- 不改变 `BusinessRadio` 的运行时行为
- 不修改 `BusinessRadio` 的 Resource 默认值
- 不涉及其他组件的修改

## Decisions

### 1. Schema 复用方案

**选择**: 在 `BusinessRadio.Behavior.designerProps.propsSchema` 中直接展开 `optionSchema`

**实现**:
```typescript
import { optionSchema } from '../schemaFactory';

BusinessRadio.Behavior = createBehavior({
  // ...
  designerProps: {
    propsSchema: {
      type: 'object',
      properties: {
        basicGroup: optionSchema.basicGroup,
        dataGroup: optionSchema.dataGroup,
      },
    },
  },
});
```

**理由**:
- 直接复用，无需复制代码
- 后续修改 `optionSchema` 时，`BusinessRadio` 自动同步
- 与 `BusinessCheckbox` 的实现方式一致

### 2. Mode 字段处理

**选择**: 保留 `mode` 字段，但在 `BusinessRadio` 的上下文中隐藏或不显示

**理由**:
- `optionSchema.basicGroup` 包含 `mode` 字段（用于 `select` 的多选模式）
- `radio` 固定为单选，不需要 `mode` 配置
- 可通过 `x-reactions` 隐藏，或保持显示但禁用

**备选方案**: 创建 `radioOptionSchema`，移除 `mode` 字段
- 优点：配置面板更简洁
- 缺点：增加代码复杂度，维护成本更高

**决定**: 暂时保留 `mode` 字段，后续可通过 `x-reactions` 优化显示逻辑

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `mode` 字段在 `radio` 配置中显示，可能误导用户 | 后续可通过 `x-reactions` 隐藏或禁用该字段 |
| 现有 `BusinessRadio` 配置可能包含自定义字段 | 向后兼容，现有配置不受影响 |
| `optionSchema` 的修改可能意外影响 `BusinessRadio` | 这是预期行为，保持组件间一致性 |

## Migration Plan

### 部署步骤
1. 打开 `packages/editor/src/materials/BusinessRadio/index.tsx`
2. 导入 `optionSchema`：`import { optionSchema } from '../schemaFactory';`
3. 移除 `radioSchema` 定义
4. 修改 `BusinessRadio.Behavior.designerProps.propsSchema.properties` 为 `{ basicGroup: optionSchema.basicGroup, dataGroup: optionSchema.dataGroup }`
5. 保存并测试：查看 `BusinessRadio` 的配置面板，确认显示"基础设置"和"静态数据配置"两个分组

### 回滚策略
- 回滚代码到修改前版本
- 现有数据不受影响（仅修改配置面板结构）

## Open Questions

1. **是否需要隐藏 `mode` 字段？** 建议后续通过 `x-reactions` 实现：当组件为 `BusinessRadio` 时隐藏 `mode` 字段
