## Context

`BusinessRadio` 组件在右侧配置面板中修改 `datasource`（静态数据配置）后，画布上的组件不会立即更新。需要刷新页面或重新选择组件才能看到修改后的效果。

**问题根因**：
- `BusinessRadio` 直接使用普通函数组件，没有使用 Formily 的 `observer` 包裹
- `ArrayItems` 修改 `datasource` 时，是原地修改 AST 树（mutate），不触发 React 的重新渲染
- `observer` 能够监听 AST 树的变化，并在数据变化时触发组件重新渲染

**对比 `BusinessCheckbox` 的实现**：
```typescript
// BusinessCheckbox - 正确实现
export const BusinessCheckbox: DnFC<IBusinessCheckboxProps> = observer((props: IBusinessCheckboxProps) => {
  // ...
}) as unknown as DnFC<IBusinessCheckboxProps>;

// BusinessRadio - 问题实现
export const BusinessRadio: DnFC<IBusinessRadioProps> = (props) => {
  // ...
};
```

## Goals / Non-Goals

**Goals:**
- 使用 `observer` 包裹 `BusinessRadio` 组件
- 添加 `datasource` 数据清洗逻辑，防止空值导致渲染错误
- 保持与 `BusinessCheckbox` 的实现一致性

**Non-Goals:**
- 不改变 `BusinessRadio` 的其他行为
- 不修改 `BusinessRadio` 的 Schema 配置
- 不涉及其他组件的修改

## Decisions

### 1. Observer 包装方式

**选择**: 使用与 `BusinessCheckbox` 相同的 `observer` 包装模式

**实现**:
```typescript
import { observer } from '@formily/react';

export const BusinessRadio: DnFC<IBusinessRadioProps> = observer((props: IBusinessRadioProps) => {
  // ...
}) as unknown as DnFC<IBusinessRadioProps>;
```

**理由**:
- `BusinessCheckbox` 已验证有效
- `observer` 能够监听 AST 树的深层变化
- TypeScript 类型兼容通过 `as unknown as DnFC` 处理

### 2. 数据清洗逻辑

**选择**: 参考 `BusinessCheckbox` 实现数据清洗

**实现**:
```typescript
const safeDatasource = (datasource || []).map((item, index) => {
  const safeLabel = item?.label !== undefined && item.label !== '' ? item.label : `未命名选项 ${index + 1}`;
  const safeValue = item?.value !== undefined && item.value !== '' ? item.value : `__empty_val_${index}`;
  return { label: String(safeLabel), value: String(safeValue) };
});
```

**理由**:
- 防止空对象导致 Ant Design 组件渲染错误
- 为未命名选项提供默认标签
- 为空值提供默认占位值

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| `observer` 可能增加组件渲染开销 | Formily 的 `observer` 已优化，仅在实际数据变化时重新渲染 |
| 数据清洗可能改变原始数据 | 清洗仅在渲染时进行，不影响 AST 树中的原始数据 |
| TypeScript 类型转换可能不安全 | 使用 `as unknown as DnFC` 是 Formily 推荐的做法 |

## Migration Plan

### 部署步骤
1. 打开 `packages/editor/src/materials/BusinessRadio/index.tsx`
2. 导入 `observer`：`import { observer } from '@formily/react';`
3. 使用 `observer` 包裹组件函数
4. 添加 `datasource` 数据清洗逻辑
5. 测试：修改静态数据配置，确认画布立即更新

### 回滚策略
- 回滚代码到修改前版本
- 现有数据不受影响

## Open Questions

无
