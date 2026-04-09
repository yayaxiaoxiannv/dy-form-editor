## Why

在 BusinessInput、BusinessSelect、BusinessCheckbox 等基础组件完成后，项目需要实现更复杂的表格类组件。表格组件的核心特性是**列配置管理**和**行数据重复渲染**。本变更将 `BusinessTable` 定义为**非容器元素**（`droppable: false`），通过属性面板的数组编排（`ArrayItems`）来管理 `columns` 配置，避免容器模式带来的数据结构冲突和交互复杂度。

## What Changes

- **扩展** `src/materials/schemaFactory.ts`：添加 `tableSchema`，定义列配置的数组结构（`columns: TTableColumn[]`）
- **新增** `src/materials/BusinessTable/index.tsx`：表格组件，实现非容器元素模式，通过遍历 `columns` 渲染 Antd Table 外壳
- **修改** `src/routes/builder.tsx`：注册 BusinessCheckbox 组件到"标准字段"分组

## Capabilities

### New Capabilities
- `table-schema`: 表格组件专属 Schema 定义，包含 `columns` 数组配置、`bordered`、`canInsert` 等属性
- `business-table`: 数据表格业务组件，采用非容器元素模式，通过属性面板编排列配置

### Modified Capabilities
<!-- 无现有能力修改 -->

## Impact

- **代码影响**：新增 BusinessTable 组件，扩展 schemaFactory
- **架构影响**：确立"数据驱动内嵌子组件"模式，列配置通过 `columns` 数组管理，而非 AST 的 `children`
- **交互模式**：用户通过右侧属性面板添加/删除列配置，而非拖拽组件到表格内部
- **数据协议**：`columns` 为 `TTableColumn[]` 数组格式，每列包含 `title`、`name`、`type`、`width`、`datasource` 等属性
