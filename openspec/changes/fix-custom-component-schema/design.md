## Context

`BusinessCustom` 组件是表单编辑器中的自定义组件，允许用户配置自定义的表单元素。该组件的配置 schema 定义在 `setting.ts` 中，但当前配置与 `@dy-form/components` 中定义的 `TCustomComponent` 类型不一致。

**当前状态**:
- `TCustomComponent` 类型定义了 `$change` 和 `$valid` 字段
- `customSchema` 配置中缺少这两个字段的配置
- 用户无法在编辑器中配置这些事件触发字段

**约束条件**:
- 保持与 `formElementSchema` 的基础结构一致
- 新增字段应放在合适的配置分组中
- 不改变现有的组件行为

## Goals / Non-Goals

**Goals:**
- 在 `customSchema` 中添加 `$change` 和 `$valid` 字段配置
- 将新增字段放入"高级设置"分组
- 保持配置 schema 与类型定义的一致性

**Non-Goals:**
- 不修改 `TCustomComponent` 类型定义
- 不改变组件的运行时行为
- 不修改其他组件的配置 schema

## Decisions

### 1. 配置分组设计

**决策**: 将 `$change` 和 `$valid` 字段放入新增的"高级设置"分组中。

**理由**:
- 这两个字段属于事件触发配置，是高级功能
- 与基础设置（如组件标识、数据源）分离，结构更清晰
- 符合其他组件的配置分组模式

**替代方案考虑**:
- 方案 A: 放入"基础设置"分组 → 会导致基础设置过于臃肿
- 方案 B: 放入"静态数据配置"分组 → 语义不匹配，这两个字段是事件配置而非数据配置

最终选择新增"高级设置"分组，因为它最符合这两个字段的语义。

### 2. 字段配置格式

**决策**: 使用标准的 Input 组件配置，与其他字符串类型字段保持一致。

**理由**:
- `$change` 和 `$valid` 都是字符串类型的事件名称
- 使用 Input 组件最简单直观
- 与项目中其他事件配置字段（如 `$datasource`）保持一致

## Risks / Trade-offs

- **[Risk]** 新增配置分组可能导致配置面板过长 → **Mitigation**: "高级设置"分组默认折叠，用户按需展开
- **[Risk]** 用户可能不理解 `$change` 和 `$valid` 的用途 → **Mitigation**: 添加清晰的 description 说明字段用途
- **[Trade-off]** 配置分组增多，但换来更清晰的语义分类

## Open Questions

- 是否需要为这两个字段添加默认值？（当前设计为可选字段，无默认值）
- 是否需要在 BusinessCustom 组件的展示区域显示这两个字段的值？（可选优化）
