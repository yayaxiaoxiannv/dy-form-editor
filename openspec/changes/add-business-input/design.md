## Context

当前项目中，CustomInput 组件在 Behavior 的 `propsSchema` 中直接定义所有配置项的 JSON Schema。这种模式存在以下问题：

1. **重复代码**：每个组件都需要重复定义相同的配置项（如 title、name、placeholder、span 等）
2. **难以维护**：修改公共配置项需要逐个修改组件文件
3. **类型不安全**：JSON Schema 与 TypeScript 接口脱节，缺乏类型推导

本项目采用 **Schema Factory 模式**，通过 TypeScript 接口的继承关系映射为 JSON Schema 的组合，实现：
- 配置项的统一管理和复用
- 类型安全的配置定义
- 清晰的配置继承层次

## Goals / Non-Goals

**Goals:**
- 实现 Schema Factory 基础架构（`schemaFactory.ts`）
- 定义三层配置接口：`Layout` → `FormElement` → `Text`
- 实现 BusinessInput 组件（单行文本）
- 移除旧的 CustomInput 组件
- 在 builder.tsx 中注册新组件

**Non-Goals:**
- 不涉及其他业务组件（NumberPicker、Select 等）的实现（留待后续变更）
- 不改变 Designable 核心引擎的工作方式
- 不修改 FormBlock 容器组件

## Decisions

### Decision 1: Schema Factory 架构设计

**选择**：使用对象展开（Spread Operator）模拟接口继承

**方案**：
```typescript
// 基础层：Layout
export const layoutSchema = { span: {...}, layout: {...} }

// 中间层：FormElement (继承 Layout)
export const formElementSchema = { ...layoutSchema, title: {...}, name: {...}, ... }

// 顶层：Text (继承 FormElement)
export const textSchema = { ...formElementSchema, prefix: {...}, suffix: {...}, ... }
```

**替代方案**：
- 方案 A：使用 JSON Schema 的 `allOf` 引用
  - 缺点：Designable 的 propsSchema 不支持 `allOf`
- 方案 B：使用函数组合生成 Schema
  - 缺点：运行时开销，代码可读性降低

**理由**：对象展开最简洁，符合 JavaScript 语法习惯，且与 TypeScript 接口继承有直接对应关系。

### Decision 2: 配置项分类

**选择**：三层接口继承结构

```
Layout (布局层)
  ├─ span: 占据栏数 (8/12/24)
  └─ layout: 布局模式 (horizontal/vertical)
  
FormElement (表单元素层)
  ├─ ...Layout
  ├─ title: 显示名称
  ├─ name: 表单名
  ├─ placeholder: 提示信息
  ├─ disabled: 是否禁用
  ├─ allowClear: 允许清除
  ├─ hidden: 是否隐藏
  └─ classNames: 自定义样式类

Text (文本层)
  ├─ ...FormElement
  ├─ prefix: 前缀文字
  ├─ suffix: 后缀文字
  ├─ $change: Change 事件标识
  └─ $valid: Valid 事件标识
```

**理由**：
- 符合表单组件的实际需求层次
- 便于后续扩展（如 NumberPicker 继承 FormElement，Select 继承 FormElement 等）

### Decision 3: 组件命名

**选择**：使用 `BusinessInput` 而非 `TInput`

**理由**：
- `Business` 前缀明确表示这是业务组件层
- 避免与底层 Antd Input 混淆
- 后续可扩展 BusinessSelect、BusinessNumber 等

### Decision 4: 布局模式实现

**选择**：在组件视图层根据 `layout` 参数条件渲染

```typescript
{layout === 'horizontal' ? (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <span>{title}</span>
    <AntdInput {...props} />
  </div>
) : (
  <div>
    <div>{title}</div>
    <AntdInput {...props} />
  </div>
)}
```

**替代方案**：使用 CSS Grid 自动布局
- 缺点：需要额外的 CSS 类，不够灵活

## Risks / Trade-offs

| Risk | Impact | Mitigation |
|------|--------|------------|
| Schema Factory 过于复杂 | 中 | 保持简单的对象展开，不引入复杂的运行时逻辑 |
| 配置项过多导致面板臃肿 | 低 | 通过 `x-component-props` 精简配置项，隐藏高级配置 |
| 迁移成本 | 低 | CustomInput 使用范围有限，手动迁移即可 |
| 后续组件类型不一致 | 中 | 在 schemaFactory 中严格定义接口，通过 TypeScript 类型检查 |

## Migration Plan

1. **阶段 1**：实现 BusinessInput 和 Schema Factory（本变更）
2. **阶段 2**：在 builder.tsx 中同时注册 CustomInput 和 BusinessInput（并行期）
3. **阶段 3**：手动迁移现有表单中的 CustomInput 到 BusinessInput
4. **阶段 4**：删除 CustomInput 组件

**回滚策略**：保留 CustomInput 代码直到所有表单迁移完成，如有问题可快速回退。

## Open Questions

1. 是否需要为 `$change` 和 `$valid` 事件标识提供更友好的配置 UI（如下拉选择可用事件列表）？
2. `rules` 校验规则是否需要在属性面板中暴露？如需暴露，如何实现联动配置？
