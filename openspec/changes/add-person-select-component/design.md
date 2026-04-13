## Context

**现状：**
- `@dy-form/components` 已定义 `TPersonSelect` 类型（继承自 `TSelect`），包含 `deps`（部门编码）和 `$datasource: 'GET_PERSONS'` 属性
- 编辑器中缺少对应的 `BusinessPersonSelect` 物料组件
- transformer 中缺少 `personSelect` 类型的转换逻辑
- 预览服务中缺少 `DPersonSelect` 渲染组件

**技术栈：**
- 编辑器基于 Designable + Formily + Ant Design
- 预览服务基于 Formily + Ant Design
- Schema 转换使用自定义 transformer

## Goals / Non-Goals

**Goals:**
- 在编辑器中实现完整的 BusinessPersonSelect 物料组件（含 Behavior、Resource、Setting Schema）
- 在预览服务中实现 DPersonSelect 渲染组件
- 实现 Schema ↔ DSL 的双向转换支持
- 支持部门配置、单选/多选模式配置

**Non-Goals:**
- 不实现部门选择器 UI（由业务系统自行实现）
- 不涉及人员搜索/过滤等高级功能
- 不修改 TPersonSelect 类型定义

## Decisions

### Decision 1: BusinessPersonSelect 复用 BusinessSelect 的渲染逻辑

**选择：** BusinessPersonSelect 组件在编辑器画布中的预览渲染复用 Ant Design Select 组件

**理由：**
- 保持与 BusinessSelect 一致的预览体验
- 减少重复代码，部门人员数据在实际运行时由 `$datasource: 'GET_PERSONS'` 动态加载
- 预览阶段仅需展示组件形态，不需要真实加载人员数据

**替代方案：**
- 实现独立的人员选择器预览：增加复杂度，预览阶段无必要

### Decision 2: 配置 Schema 设计

**选择：** 在 optionSchema.basicGroup 基础上添加 `deps` 字段配置，**移除静态数据源配置**

**Schema 结构：**
```typescript
{
  basicGroup: {
    properties: {
      ...formElementSchema,  // title, name, span, layout, disabled, hidden
      mode: 'single' | 'multiple',
      deps: string  // 部门编码（文本输入）
    }
  }
  // 不包含 dataGroup，因为人员选择器只支持动态数据源
}
```

**理由：**
- `TPersonSelect` 只能通过 `$datasource: 'GET_PERSONS'` 加载数据
- 静态数据配置对人员选择器无意义，移除可避免用户误用
- `deps` 使用简单文本输入，部门编码由业务系统定义

### Decision 3: Transformer 映射关系

**选择：**
- `TYPE_TO_COMPONENT`: `personSelect` → `BusinessPersonSelect`
- `COMPONENT_TO_TYPE`: `BusinessPersonSelect` → `personSelect`
- `schema2dsl`: 提取 `deps` 和 `$datasource` 属性
- `dsl2schema`: 根据 `type: 'personSelect'` 创建对应 Schema

**理由：**
- 遵循现有 transformer 设计模式
- 保持双向转换的完整性

## Risks / Trade-offs

**[Risk]** 部门编码 (`deps`) 配置后未校验有效性 → **Mitigation:** 后续可在业务层添加部门有效性校验

**[Risk]** 预览模式与实际运行模式数据源不一致 → **Mitigation:** 预览使用静态数据或空数据，实际运行由 `$datasource: 'GET_PERSONS'` 加载

**[Risk]** 多选模式与单选模式的值类型不同 → **Mitigation:** 遵循 TSelect 的 `value?: string | string[]` 设计，多选时返回数组

## Open Questions

- 是否需要为 `deps` 字段提供部门选择下拉框（而非纯文本输入）？（建议后续迭代实现）
- 是否需要支持多个部门编码？（当前设计为单个部门）
