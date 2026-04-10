## Context

当前 dy-form-editor 项目使用 Formily 作为表单解决方案，通过 Designable 实现可视化编辑器。标准组件位于 `packages/editor/src/materials/` 目录下，包含 BusinessInput、BusinessCheckbox、BusinessRadio、BusinessSelect、BusinessTable 等组件。

**当前问题：**
1. 配置面板中的「表单名」命名不符合用户心智模型，应该是「字段名」
2. 静态选项数据（datasource）使用 Formily 的 DataSourceSetter，但缺乏直观的动态增删交互
3. 配置面板没有分组，所有配置项混在一起，用户体验差
4. 画布上默认带有不必要的配置
5. BusinessCheckbox 的「全选」按钮位置不合理，提示信息多余
6. BusinessTable 的列配置修改后不能实时反映到画布上

**技术约束：**
- 使用 React 19 + TypeScript
- Formily 作为表单状态管理方案
- Designable 作为可视化编辑器核心
- Ant Design 作为 UI 组件库

## Goals / Non-Goals

**Goals:**
- 统一所有标准组件的配置面板分组结构
- 实现静态选项数据的动态增删交互（Formily ArrayItems 模式）
- 优化 BusinessCheckbox 和 BusinessTable 的配置与渲染逻辑
- 清理画布默认配置
- 确保配置修改后画布实时更新

**Non-Goals:**
- 不改变组件的核心功能逻辑
- 不引入新的第三方依赖
- 不改变现有的项目架构和目录结构
- 不涉及后端接口或数据模型的变更

## Decisions

### 1. 配置分组策略

**决策：** 使用 Formily 的 `type: 'void'` + `x-component: 'Collapse'` 或自定义分组组件实现配置面板的分组展示。

**方案对比：**
- **方案 A（采用）**: 在 schema 中使用 `type: 'void'` 节点配合 `x-component: 'Collapse'`，将相关配置项组织到分组中
  - 优点：符合 Formily 规范，无需修改 Designable 核心
  - 缺点：需要为每个组件重新定义 schema 结构
  
- **方案 B**: 修改 Designable 的 PropsPanel 渲染逻辑，支持原生分组
  - 优点：一次修改，所有组件生效
  - 缺点：侵入性强，维护成本高

** rationale:** 方案 A 更符合 Formily 的设计哲学，且风险可控。

### 2. 静态选项数据动态交互

**决策：** 使用 Formily 的 `ArrayItems` 组件替代 `DataSourceSetter`，实现可视化的 list 增删交互。

**实现细节：**
```typescript
datasource: {
  type: 'array',
  'x-decorator': 'FormItem',
  'x-component': 'ArrayItems',
  items: {
    type: 'object',
    properties: {
      label: { type: 'string', 'x-component': 'Input', title: '标签' },
      value: { type: 'string', 'x-component': 'Input', title: '值' },
      // 删除按钮
    }
  }
}
```

**视觉区分：** 使用 `ArrayItems` 的卡片样式，每个选项显示为独立卡片，支持拖拽排序。

### 3. 字段名重命名

**决策：** 将 schema 中的 `title: '表单名 (Name)'` 改为 `title: '字段名'`，同时保留 `name` 作为字段标识符。

### 4. BusinessCheckbox 全选按钮布局

**决策：** 在画布渲染时，将「全选」按钮与标题放在同一行，使用 flex 布局右对齐。

**实现：**
```tsx
<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
  <span>{title}</span>
  {useCheckAll && <Checkbox>全选</Checkbox>}
</div>
```

### 5. BusinessTable 实时更新

**决策：** 确保 columns 配置变更时，画布上的 Table 组件能够重新渲染。

**问题分析：** 当前可能是由于 props 没有正确触发更新，或者 Table 组件的 columns 没有响应式绑定。

**解决方案：**
- 确保 columns 作为 props 正确传递给 BusinessTable 组件
- 在组件内部使用 `useEffect` 或 Formily 的响应式机制监听 props 变化
- 检查是否需要使用 `key` 强制重新渲染

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| Schema 结构调整可能导致现有配置不兼容 | 中 | 保持字段名和数据结构不变，仅调整展示逻辑 |
| ArrayItems 替代 DataSourceSetter 可能丢失部分功能 | 低 | 提前验证 ArrayItems 是否满足所有需求 |
| BusinessTable 实时更新可能影响性能 | 低 | 仅在配置变更时触发更新，避免频繁重渲染 |
| 分组后配置项层级变深，用户需要适应 | 低 | 分组命名清晰，提供视觉引导 |

## Migration Plan

1. **阶段 1**: 修改 `schemaFactory.ts`，调整配置项命名和分组结构
2. **阶段 2**: 更新所有标准组件的 Behavior 定义，应用新的 schema
3. **阶段 3**: 优化 BusinessCheckbox 和 BusinessTable 的画布渲染逻辑
4. **阶段 4**: 清理画布默认配置
5. **阶段 5**: 测试验证，确保所有组件功能正常

**回滚策略：** 由于是配置层面的调整，不涉及数据结构变更，回滚只需恢复代码即可。

## Open Questions

1. **静态选项数据的 Item 是否需要支持更多配置？** 目前只需要 label 和 value，未来可能需要扩展（如禁用状态、颜色等）
2. **BusinessTable 的列配置是否需要支持拖拽排序？** 当前需求未明确，建议后续评估
3. **分组是否使用 Collapse 折叠面板？** 需要考虑默认展开还是折叠状态
