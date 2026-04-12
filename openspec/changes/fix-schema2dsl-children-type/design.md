## Context

当前 `schema2dsl.ts` 中存在多处 `any` 类型使用，这是脆弱易变的部分：

1. **`extractTreeNodeToDSL(node: any): any | null`** - 函数签名完全使用 `any`
2. **`const children: any[] = []`** - formBlock 子节点数组使用 `any[]`
3. **`transformTreeNodeToDSL(tree: any)`** - 入口函数参数使用 `any`
4. **多处 `(child: any)` 等回调参数**

这导致：
- 类型系统无法验证子节点的类型是否正确
- 无法在编译时发现表单配置与类型定义的不一致
- 降低了代码的可维护性和 IDE 的智能提示能力

`@dy-form/components` 包已经在 `form-type.d.ts` 中定义了完整的类型系统：
- `TFormBlock` 继承自 `TContainer<T>`，其中 `T` 是 15 种表单元素类型的联合类型
- `children` 的类型已经明确定义为 `T[]`

### 完整的类型列表（来自 `TFormBlock['children']`）

```
TInput | TNumberInput | TSelect | TTextArea | TTime | TDate | TDateRange | 
TFileUpload | TTable | TTreeSelect | TRadio | TCheckbox | TSwitch | TTransfer | TCustomComponent
```

### 当前 `COMPONENT_TO_TYPE` 映射

```
BusinessInput -> text
BusinessSelect -> select
BusinessRadio -> radio
BusinessCheckbox -> checkbox
BusinessDate -> date
BusinessDateRange -> dateRange
BusinessTable -> table
FormBlock -> formBlock
```

**注意**: 当前映射仅覆盖了 8 种组件类型，但 `TFormBlock['children']` 支持 15 种。这是一个潜在的类型不匹配问题，需要在实现过程中发现并记录。

## Goals / Non-Goals

**Goals:**
- 将 `children` 的类型从 `any[]` 订正为 `@dy-form/components` 包中定义的正确类型
- 确保类型定义与 `TFormBlock` 接口完全对齐
- 保持现有功能不变，仅改进类型安全性

**Non-Goals:**
- 不改变 `schema2dsl.ts` 的核心逻辑
- 不修改 `@dy-form/components` 包中的类型定义
- 不添加新的功能或组件类型

## Decisions

### 类型选择

**决策**: 使用 `TFormBlock['children']` 作为 `children` 数组的类型

**理由**: 
1. `TFormBlock` 已经通过 `TContainer<T>` 定义了 `children` 的完整类型
2. 直接引用包中已有的类型，避免重复定义
3. 如果未来 `TFormBlock` 的子类型发生变化，类型会自动同步

**替代方案考虑**:
- 方案 A: 手动写出完整的联合类型 - 会导致代码重复，维护成本高
- 方案 B: 从 `TContainer` 导入类型 - 需要额外的导入，不如直接从 `TFormBlock` 推断简洁

最终选择从 `TFormBlock` 推断类型，代码更简洁且与现有类型系统一致。

## Risks / Trade-offs

- **[风险]**: 如果 `@dy-form/components` 包中的类型定义不完整，可能导致类型错误
  - **缓解**: 这正是我们想要的效果 - 编译时暴露问题，而不是运行时

- **[风险]**: 类型变更可能导致现有代码出现类型错误
  - **缓解**: 这是预期行为，帮助我们发现和修复潜在问题

## Migration Plan

1. 修改 `schema2dsl.ts` 中的类型定义
2. 运行 TypeScript 编译检查 (`tsc -b`)
3. 修复可能出现的类型错误
4. 验证功能正常

## Open Questions

无
