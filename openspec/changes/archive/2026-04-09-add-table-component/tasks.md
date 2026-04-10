## 1. 扩展 Schema Factory

- [x] 1.1 定义 `tableColumnSchema`（列配置对象结构）
- [x] 1.2 实现 `title`、`name`、`width`、`type` 配置项
- [x] 1.3 实现 `datasource` 配置项及 `x-reactions` 联动（仅 select 类型显示）
- [x] 1.4 定义 `tableSchema`（包含 bordered、canInsert、columns）
- [x] 1.5 配置 `columns` 使用 `ArrayItems` 组件

## 2. BusinessTable 组件实现

- [x] 2.1 创建 `packages/editor/src/materials/BusinessTable/` 目录
- [x] 2.2 复制 `BusinessInput/styles.css` 到 `BusinessTable/styles.css`
- [x] 2.3 实现 `BusinessTable/index.tsx` 视图层
- [x] 2.4 实现 `columns` 到 `antdColumns` 的转换逻辑
- [x] 2.5 实现控件占位渲染（`[text 控件]`、`[select 控件]` 等）
- [x] 2.6 实现 `bordered` 和 `canInsert` 条件渲染
- [x] 2.7 实现 `BusinessTable.Behavior`（`droppable: false`，使用 tableSchema）
- [x] 2.8 实现 `BusinessTable.Resource`（默认配置带示例列）

## 3. 注册组件到编辑器

- [x] 3.1 在 `builder.tsx` 中导入 BusinessTable
- [x] 3.2 在左侧物料区"标准字段"分组添加 BusinessTable.Resource
- [x] 3.3 在 `ComponentTreeWidget.components` 中注册 BusinessTable
- [x] 3.4 验证属性面板正确显示 ArrayItems 列配置编辑器

## 4. 验证与测试

- [x] 4.1 运行 TypeScript 编译检查 (`pnpm build`)
- [x] 4.2 运行 ESLint 检查 (`pnpm lint`)
- [x] 4.3 验证 BusinessTable 拖拽到画布正确渲染
- [x] 4.4 验证 columns 数组配置（添加/删除/排序列）
- [x] 4.5 验证 type 配置（text/select/date）
- [x] 4.6 验证 datasource 联动显示（仅 select 类型显示）
- [x] 4.7 验证 bordered 和 canInsert 配置
- [x] 4.8 验证控件占位文本正确显示
