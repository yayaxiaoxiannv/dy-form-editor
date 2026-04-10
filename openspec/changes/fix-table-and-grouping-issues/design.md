## Context

当前 dy-form-editor 项目在配置面板的分组显示和实时更新方面存在 5 个关键问题：

1. **分组名称不显示**：使用了错误的组件名 `Collapse.Item` 而非 `CollapseItem`
2. **BusinessTable 列配置未渲染**：Behavior 名称错误导致响应式绑定失效
3. **BusinessSelect/Radio 分组失效**：同样的 CollapseItem 组件名错误
4. **画布无法实时更新**：缺少 ArrayItems.Item 包装器和 key 更新逻辑不正确
5. **Table 列配置空间受限**：需要在弹窗中配置复杂的子表单

**技术约束：**
- 使用 Formily 作为表单状态管理方案
- Designable 作为可视化编辑器核心
- Ant Design 作为 UI 组件库
- 需要保持与现有组件架构的兼容性

## Goals / Non-Goals

**Goals:**
- 修复所有分组显示问题，确保分组标题正确显示
- 修复 BusinessTable 的 Behavior 名称，建立正确的响应式绑定
- 为所有数组类型配置添加 ArrayItems.Item 包装器
- 实现 TableColumnSetter 自定义设置器，提供弹窗式配置界面
- 确保所有配置修改后画布实时更新

**Non-Goals:**
- 不改变组件的核心功能逻辑
- 不引入新的第三方依赖
- 不改变现有的项目架构和目录结构

## Decisions

### 1. 分组组件名称修复

**决策：** 将所有 `'x-component': 'Collapse.Item'` 改为 `'x-component': 'CollapseItem'`

**理由：** `CollapseItem` 是 `@designable/react-settings-form` 中注册的折叠面板组件的正确名称。使用错误的名称导致组件无法渲染。

### 2. BusinessTable Behavior 名称修复

**决策：** 将 `name: 'ArrayTableSource'` 改为 `name: 'BusinessTable'`

**理由：** Behavior 的 name 必须与组件名和 componentName 保持一致，否则 Designable 无法建立响应式绑定，导致配置变更无法触发画布更新。

### 3. ArrayItems.Item 包装器

**决策：** 为所有数组类型的 items 添加 `'x-component': 'ArrayItems.Item'`

**理由：** ArrayItems.Item 是 Formily 用于追踪数组子项变更的关键组件。没有它，Formily 无法精确监听数组元素的变更，导致画布无法实时更新。

### 4. Table 组件 key 更新逻辑

**决策：** 使用 `JSON.stringify(columns)` 生成 key，或移除 key 依赖

**理由：** 原逻辑 `${columns?.length || 0}-${bordered}` 只在列数量变化或 bordered 变化时才更新，修改列名等属性时不会触发重渲染。

### 5. TableColumnSetter 自定义设置器

**决策：** 实现一个弹窗式配置组件，在 Modal 中提供宽敞的配置空间

**技术实现：**
```tsx
// 使用 observer 包装，响应 Formily 的 value/onChange
export const TableColumnSetter = observer((props: { value: any[]; onChange: (val: any[]) => void }) => {
  const [visible, setVisible] = useState(false);
  const [tempColumns, setTempColumns] = useState<any[]>([]);
  
  // 打开时深拷贝当前数据
  // 保存时调用 props.onChange 写回 AST
  // 在 Modal 中使用 Antd Table 展示和编辑列配置
});
```

**注册方式：**
```tsx
SettingsForm.registerBuiltinComponents({
  TableColumnSetter,
});
```

**Schema 使用：**
```typescript
columns: {
  title: '列与子组件配置',
  type: 'array',
  'x-decorator': 'FormItem',
  'x-component': 'TableColumnSetter', // 使用自定义设置器
}
```

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 自定义设置器可能丢失 Formily 的响应式能力 | 中 | 使用 `observer` 包装组件，确保响应 Formily 的状态变化 |
| Modal 中的数据与 AST 同步延迟 | 低 | 使用深拷贝临时数据，保存时才写回 AST |
| 弹窗配置可能增加用户操作步骤 | 低 | 提供更宽敞的配置空间，减少误操作，整体提升体验 |
| 修改 BusinessTable Behavior 名称可能影响现有逻辑 | 中 | 确保 name 与 componentName 一致，不影响其他组件 |

## Migration Plan

1. **阶段 1**: 修复所有 schema 中的 CollapseItem 组件名
2. **阶段 2**: 修复 BusinessTable 的 Behavior 名称
3. **阶段 3**: 为所有数组类型添加 ArrayItems.Item 包装器
4. **阶段 4**: 创建 TableColumnSetter 组件并注册
5. **阶段 5**: 修改 tableSchema 使用自定义设置器
6. **阶段 6**: 测试验证所有修复

**回滚策略：** 由于是配置层面的修复，不涉及数据结构变更，回滚只需恢复代码即可。

## Open Questions

1. **TableColumnSetter 中是否需要支持拖拽排序？** 当前设计未包含拖拽，后续可评估添加
2. **弹窗中是否需要支持更复杂的子表单配置（如联动规则）？** 当前只支持基础配置，复杂配置可通过"高级配置"按钮扩展
3. **是否需要在弹窗中使用 Formily 渲染表单？** 当前使用原生 Antd 实现，更简单可控；如需复杂验证可改用 Formily
