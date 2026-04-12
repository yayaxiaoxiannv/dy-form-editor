## Context

当前 BusinessTable 的列配置采用扁平化的表单布局，所有配置项（包括子表单的选项配置）都直接展示在右侧配置面板中。当列的控件类型为 `select`/`checkbox`/`radio` 时，需要配置 `datasource`（静态选项列表）和 `$datasource`（动态数据源接口），这些配置项占用大量空间，导致：

1. **界面拥挤**：列配置面板需要展示多个字段（列名、字段名、控件类型、选项配置），垂直空间不足
2. **可维护性差**：选项配置的增删改操作分散在多个 Input 组件中，代码复杂
3. **用户体验不佳**：配置多个列时需要频繁滚动，且选项配置与基础配置混杂

## Goals / Non-Goals

**Goals:**
- 将子表单的高级配置（`datasource`、`$datasource`）移入弹窗，释放主配置面板空间
- 实现条件显示：仅在控件类型为 `select`/`radio`/`checkbox` 时显示高级配置按钮
- 保持数据结构清晰：高级配置存储在 `advancedProps` 字段，与基础配置分离
- 弹窗内编辑不实时污染外部表单，仅在确认时写回 AST

**Non-Goals:**
- 不改变现有的列配置基础字段（`title`、`name`、`type`）的结构和行为
- 不引入新的状态管理方案，沿用现有的 Formily AST 机制
- 不支持嵌套的嵌套配置（如选项的选项），仅处理一层选项列表

## Decisions

### 1. 弹窗设置器 vs 展开面板

**选择**: 使用 Modal 弹窗而非 Collapse 展开面板

**理由**:
- Modal 提供独立的编辑空间，可容纳更复杂的配置 UI（如选项列表的增删改）
- 避免主配置面板高度剧烈变化，保持布局稳定
- 符合 Ant Design 的设计模式，用户认知成本低

**备选方案**: 使用 `Collapse` 展开面板
- 优点：无需额外状态管理，配置实时生效
- 缺点：占用主面板空间，多列配置时滚动频繁

### 2. 临时状态 vs 实时联动

**选择**: 弹窗内使用临时状态 (`tempData`)，确认时才写回 AST

**理由**:
- 避免编辑过程中污染外部表单状态
- 用户可取消操作，恢复到编辑前状态
- 减少不必要的 AST 更新和组件重渲染

**实现方式**:
- 打开弹窗时深拷贝 `props.value` 到 `tempData`
- 弹窗内所有操作修改 `tempData`，不触发 `props.onChange`
- 点击"确认"时调用 `props.onChange(tempData)` 写回 AST

### 3. 数据结构设计

**选择**: 高级配置存储在 `advancedProps` 字段，结构为：
```typescript
{
  datasource: Array<{ label: string; value: string }>;
  $datasource: string; // API 接口地址
}
```

**理由**:
- 与基础配置 (`title`、`name`、`type`) 分离，结构清晰
- `$` 前缀表示动态数据源，符合项目命名约定
- 向后兼容：现有列配置不包含 `advancedProps`，不影响已存在的表格

### 4. 联动显示逻辑

**选择**: 使用 Formily 的 `x-reactions` 实现条件显示

**实现**:
```typescript
advancedProps: {
  type: 'object',
  'x-component': 'ColumnAdvancedSetter',
  'x-reactions': {
    dependencies: ['.type'],
    fulfill: {
      state: {
        visible: '{{ ["select", "radio", "checkbox"].includes($deps[0]) }}',
      },
    },
  },
}
```

**理由**:
- 声明式联动，无需手动编写副作用逻辑
- 利用 Formily 的响应式系统，自动追踪依赖变化
- 代码简洁，易于维护

### 5. 布局方案

**选择**: 在 `ArrayItems.Item` 内部使用垂直 `Space` 布局

**实现**:
```typescript
layoutWrapper: {
  type: 'void',
  'x-component': 'Space',
  'x-component-props': {
    direction: 'vertical',
    style: { width: '100%' },
  },
  // ...
}
```

**理由**:
- 切断 `ArrayItems.Item` 的默认横向布局
- 每个列配置项独立成块，视觉清晰
- 便于后续扩展更多配置项

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 弹窗内编辑的数据格式与 AST 结构不一致导致写回失败 | 使用深拷贝 (`JSON.parse(JSON.stringify())`) 确保数据结构一致 |
| 用户误操作关闭弹窗导致编辑内容丢失 | 弹窗关闭前检测是否有未保存的修改，弹出确认提示（可选优化） |
| `advancedProps` 字段与现有列配置字段冲突 | 使用保留字段名，避免与业务字段重名 |
| 弹窗层级被其他组件遮挡 | 设置合适的 `zIndex`，或使用 `destroyOnClose` 确保弹窗销毁后不残留 |
| 选项列表较长时弹窗高度溢出 | 设置 `maxHeight` 和 `overflowY: 'auto'` 实现内部滚动 |

## Migration Plan

### 部署步骤
1. 创建 `ColumnAdvancedSetter.tsx` 组件
2. 修改 `tableSchema` 中的 `columnGroup` 配置
3. 在 `builder.tsx` 中注册 `ColumnAdvancedSetter`
4. 测试：新增表格列、配置子表单类型、保存并预览

### 回滚策略
- 回滚代码到修改前版本
- 现有数据不受影响（`advancedProps` 为可选字段，不存在时组件正常渲染）

## Open Questions

1. **是否需要支持动态数据源的参数配置？** 当前仅支持配置接口地址，后续可能需要支持请求参数、数据转换等
2. **是否需要支持选项的排序功能？** 当前通过上下移动按钮实现排序，是否需要拖拽排序？
3. **是否需要支持选项的批量导入/导出？** 如从 JSON 文件导入选项列表
