## Context

表格组件（Table）与基础表单组件的核心区别在于：
1. **结构化数据**：表格由列（columns）定义结构，每列包含不同的控件类型
2. **行数据重复**：每行数据按照列定义重复渲染，而非单一的表单字段
3. **配置复杂度**：需要管理列的添加、删除、排序，以及每列的控件类型和选项数据

如果将表格设为容器（`droppable: true`），引擎会在 AST 中将拖入的组件作为 `children`，这与 `columns: TTableColumn[]` 的 Schema 定义发生数据结构冲突。此外，实现表格列的精确拖拽插入需要极高的视口拦截和坐标计算成本，极易引发交互崩溃。

因此，本设计采用**非容器元素**（`droppable: false`）模式，通过属性面板的数组编排（ArrayItems）来维护 `columns` 数组。

## Goals / Non-Goals

**Goals:**
- 扩展 schemaFactory，添加 `tableSchema` 定义
- 实现 BusinessTable 组件，采用非容器元素模式
- 通过 ArrayItems 在属性面板提供列配置的添加/删除/排序功能
- 支持列控件类型联动（当 type 为 select 时显示 datasource 配置）
- 在画布中渲染表格外壳，显示控件占位效果
- 在 builder.tsx 中注册到"标准字段"分组

**Non-Goals:**
- 不涉及运行时的真实数据渲染（由运行态引擎处理）
- 不支持拖拽组件到表格内部（通过列配置管理）
- 不支持复杂的列操作（如固定列、排序、筛选等）

## Decisions

### Decision 1: 非容器元素模式

**选择**：明确声明 `droppable: false`，表格是一个叶子节点

```typescript
BusinessTable.Behavior = createBehavior({
  designerProps: {
    droppable: false, // 明确声明为非容器元素
    propsSchema: { ...tableSchema },
  },
});
```

**理由**：
- 与 `columns: TTableColumn[]` 的 Schema 定义一致
- 避免 AST 的 `children` 与 `props.columns` 的数据结构冲突
- 降低交互复杂度，用户通过属性面板管理列配置

**替代方案**：
- 方案 A：设为容器（`droppable: true`）
  - 缺点：需要重新设计 Schema，将 `columns` 改为 `children`，失去数组编排能力
- 方案 B：支持两种模式
  - 缺点：增加复杂度，且容器模式与 Schema 冲突

### Decision 2: ArrayItems 数组编排

**选择**：使用 `ArrayItems` 组件在属性面板提供列配置的可视化编辑

```typescript
columns: {
  title: '列配置',
  type: 'array',
  'x-decorator': 'FormItem',
  'x-component': 'ArrayItems', // 字符串指令，由 Designable 内部注册表解析
  items: tableColumnSchema,
}
```

**工作机制**：
1. `@designable/react-settings-form` 在初始化 `<SettingsForm />` 时，已内部注册 `ArrayItems` 组件
2. 当用户在画布选中 BusinessTable 时，`<SettingsForm />` 读取 Schema
3. 解析 `'x-component': 'ArrayItems'`，从注册表中获取组件实体并渲染
4. 用户通过 UI 添加/删除/排序列配置

**理由**：
- 无需手动导入和注册组件，使用字符串指令即可
- 提供完整的数组编辑能力（添加、删除、排序、展开/折叠）
- 与 Designable 生态无缝集成

### Decision 3: 列控件类型联动

**选择**：使用 `x-reactions` 实现当 `type` 为 `select` 时才显示 `datasource` 配置

```typescript
datasource: {
  title: '选项数据',
  type: 'array',
  'x-component': 'DataSourceSetter',
  'x-reactions': {
    dependencies: ['.type'],
    fulfill: {
      state: {
        visible: '{{$deps[0] === "select"}}',
      },
    },
  },
}
```

**理由**：
- 避免无关配置项干扰用户
- 保持属性面板简洁
- `x-reactions` 是 Formily 的标准联动机制

### Decision 4: 画布表格渲染策略

**选择**：在画布中渲染 Antd Table 外壳，控件列显示占位文本

```typescript
const antdColumns = columns.map((col) => ({
  title: col.title || '未命名列',
  dataIndex: col.name,
  width: col.width,
  render: () => <span style={{ color: '#999' }}>[{col.type || 'text'} 控件]</span>,
}));

<Table columns={antdColumns} dataSource={[]} bordered={bordered} pagination={false} />
```

**理由**：
- 编排态无需真实数据，`dataSource={[]}` 简化渲染
- 占位文本告诉用户该列是什么控件类型
- 与运行态的真实渲染分离，保持关注点清晰

### Decision 5: 列配置结构

**选择**：每列包含以下属性

| 属性 | 类型 | 说明 |
|------|------|------|
| `title` | string | 列名（显示在表头） |
| `name` | string | 字段名（对应数据键） |
| `width` | number | 列宽（可选） |
| `type` | string | 控件类型（text/select/date） |
| `datasource` | array | 选项数据（仅 select 类型需要） |

**理由**：
- 覆盖基础需求（列名、字段名、控件类型）
- `datasource` 通过联动仅在选择器类型时显示
- 可扩展（后续可添加 `fixed`、`sortable` 等）

## Risks / Trade-offs

| Risk | Impact | Mitigation |
|------|--------|------------|
| ArrayItems 组件未正确注册 | 中 | 确认 `@designable/react-settings-form` 版本，检查内部注册表 |
| x-reactions 联动语法错误 | 低 | 使用 Formily 标准语法，测试验证 |
| 画布表格与运行态不一致 | 低 | 明确区分编排态和运行态，占位文本仅作提示 |
| 列配置复杂导致 Schema 臃肿 | 中 | 保持精简，后续可通过扩展机制添加高级配置 |

## Open Questions

1. 是否需要支持更多控件类型（如 checkbox、radio、number）？
2. 是否需要支持列的固定（`fixed: 'left' | 'right'`）？
3. 是否需要支持表格的排序和筛选功能？
4. `canInsert` 按钮在画布中仅作为视觉提示，实际新增行逻辑由运行态处理？
