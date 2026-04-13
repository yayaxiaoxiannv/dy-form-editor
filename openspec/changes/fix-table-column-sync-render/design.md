## Context

当前 BusinessTable 组件在编辑器画布上的渲染存在响应式更新问题。当用户在右侧配置面板中修改列配置（columns 数组中的 name、title 等字段）时，画布上的表格预览不会立即反映这些变化。

**现状分析：**
- BusinessTable 组件使用函数式组件，接收 props 进行渲染
- columns 数据通过 props 传入，但在渲染时没有建立有效的响应式依赖
- 相比之下，BusinessSelect 通过 Formily 的 observer 机制和动态数据源标识（`$datasource`）实现了响应式更新

**技术背景：**
- 项目使用 Formily 作为表单引擎，Designable 作为设计器引擎
- Formily 提供 `@formily/react` 的 observer HOC 用于响应式更新
- Designable 通过节点树管理组件状态和属性

## Goals / Non-Goals

**Goals:**
- 实现 BusinessTable 列配置的实时响应式更新
- 当列的 name、title、type、width 等属性变化时，画布立即重新渲染
- 保持与现有 Schema 配置系统的兼容性
- 代码改动最小化，不引入新的依赖

**Non-Goals:**
- 不改变 Table 组件的 API 接口和 Schema 配置结构
- 不涉及移动端适配（由 mobile 包单独处理）
- 不优化表格渲染性能（如虚拟滚动等）

## Decisions

### Decision 1: 使用 JSON.stringify(columns) 作为 key 触发更新

**选择：** 为 Table 组件添加 `key={JSON.stringify(columns)}` 属性

**理由：**
- 简单直接，无需深入理解 Formily 响应式 internals
- 当 columns 数组任何属性变化时，key 值改变，触发 React 组件重新挂载
- 与现有代码风格一致，代码中已有 `const tableKey = JSON.stringify(columns) + String(bordered)` 的实现

**替代方案：**
- 使用 Formily observer：需要改造组件为 observer 模式，改动较大
- 使用 Designable 节点更新事件：需要订阅事件并手动触发更新，复杂度高

### Decision 2: 保持现有 columns 数据结构不变

**选择：** 不修改 columns 的数据结构和 Schema 配置

**理由：**
- 向后兼容，现有表单配置无需迁移
- 减少改动范围，降低风险
- columns 结构已经满足业务需求

## Risks / Trade-offs

**[Risk]** JSON.stringify 可能导致性能问题 → **Mitigation:** Table 组件通常列数有限（<20 列），stringify 开销可忽略；且仅在配置变化时触发

**[Risk]** key 变化导致组件完全重新挂载，可能丢失内部状态 → **Mitigation:** Table 组件本身无用户输入状态，仅用于预览展示，无状态丢失风险

**[Risk]** 与 Formily 响应式机制不一致 → **Mitigation:** 当前为权宜之计，后续可统一改造为 observer 模式

## Open Questions

- 是否需要将 BusinessTable 改造为完全的 observer 组件以统一响应式模式？（建议后续迭代进行）
- 是否需要为其他类似组件（如 BusinessInput 等）也应用相同的修复模式？
