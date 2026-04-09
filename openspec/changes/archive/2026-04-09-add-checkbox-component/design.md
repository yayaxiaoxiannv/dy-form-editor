## Context

复选框组件（Checkbox Group）与单选框（Radio Group）的核心区别在于：
1. **多选性**：复选框天然支持多选，用户可以选择 0 个或多个选项
2. **全选需求**：当选项较多时，用户需要快速全选/取消全选的能力
3. **半选状态**：当部分选项被选中时，全选按钮应显示半选状态（indeterminate）

Formily 引擎内部只需要接收一个完整的字符串数组（如 `["1", "2", "3"]`），不需要知道"是否点击了全选"。因此，`BusinessCheckbox` 组件的职责是作为**状态聚合器**，在内部消化全选/半选的状态计算和批量提交逻辑。

## Goals / Non-Goals

**Goals:**
- 扩展 schemaFactory，基于 `optionSchema` 派生 `checkboxSchema`
- 实现 BusinessCheckbox 组件，支持多选提交
- 实现全选/半选状态计算逻辑
- 支持配置"启用全选"开关
- 在 builder.tsx 中注册新组件到"选择组件"分组

**Non-Goals:**
- 不涉及选项的动态增删（由 datasource 配置决定）
- 不修改引擎的状态管理逻辑
- 不支持嵌套选项（如分组复选框）

## Decisions

### Decision 1: checkboxSchema 设计

**选择**：基于 `optionSchema` 派生，剔除 `mode` 属性，添加 `useCheckAll` 开关

```typescript
const { mode: _mode, ...baseOptionSchema } = optionSchema;

export const checkboxSchema = {
  ...baseOptionSchema,
  useCheckAll: {
    title: '启用全选',
    type: 'boolean',
    default: false,
    'x-decorator': 'FormItem',
    'x-component': 'Switch',
  },
};
```

**理由**：
- 复选框天然是多选，不需要 `mode` 配置
- 复用 `optionSchema` 中的通用属性（title、name、datasource、disabled 等）
- `useCheckAll` 让用户控制是否显示全选按钮

**替代方案**：
- 方案 A：重新定义完整的 Schema
  - 缺点：重复代码，不利于维护
- 方案 B：保留 `mode` 属性，允许切换单选/多选
  - 缺点：语义混淆，单选应由 Radio 处理

### Decision 2: 全选/半选状态计算

**选择**：在组件视图层实时计算派生状态

```typescript
const checkedCount = value.length;
const totalCount = plainOptions.length;
const indeterminate = checkedCount > 0 && checkedCount < totalCount;
const isCheckAll = totalCount > 0 && checkedCount === totalCount;
```

**状态定义**：
- **半选（indeterminate）**：有选中的，但没全选 → `checkedCount > 0 && checkedCount < totalCount`
- **全选（isCheckAll）**：有选项，且全部被选中 → `totalCount > 0 && checkedCount === totalCount`

**理由**：
- 状态计算是纯函数，无副作用
- 每次渲染时自动更新，无需手动管理
- 符合 React 受控组件模式

### Decision 3: 全选按钮事件劫持

**选择**：在全选按钮的 `onChange` 中直接提交全量数组或空数组

```typescript
const onCheckAllChange = (e: CheckboxChangeEvent) => {
  // 如果勾选，提交全量数组；如果取消，提交空数组
  onChange?.(e.target.checked ? plainOptions : []);
};
```

**理由**：
- 一次性提交完整状态，避免引擎多次更新
- 逻辑简单直观：全选 = 所有选项值，取消全选 = 空数组
- 与 Ant Design Checkbox.Group 的 API 一致

### Decision 4: 数据协议

**选择**：`value` 为 `string[]` 数组格式，与 Ant Design Checkbox.Group 一致

**示例**：
```typescript
value: ["1", "2", "3"]  // 选中三个选项
value: []               // 未选中任何选项
value: ["1"]            // 只选中一个选项
```

**理由**：
- 与 Ant Design 原生 API 一致，降低学习成本
- 引擎只需维护一个数组，无需关心内部状态
- 便于后续 DSL 转换层处理

## Risks / Trade-offs

| Risk | Impact | Mitigation |
|------|--------|------------|
| 空 datasource 时全选按钮渲染异常 | 低 | 添加条件判断：`totalCount > 0` 时才渲染全选按钮 |
| 禁用状态下全选按钮仍可点击 | 中 | 全选按钮继承 `disabled` 属性 |
| 动态修改 datasource 导致状态丢失 | 低 | 当前不支持动态修改，需重新配置组件 |
| 半选状态视觉不明显 | 低 | 使用 Ant Design 内置的 `indeterminate` 属性，样式已优化 |

## Open Questions

1. 是否需要支持"反选"功能（选中未选中的，取消已选中的）？
2. 是否需要为全选按钮提供自定义文本配置（如"选择全部"而非"全选"）？
3. 是否需要支持选项禁用（某些选项不可选）？这需要在 datasource 中添加 `disabled` 字段
