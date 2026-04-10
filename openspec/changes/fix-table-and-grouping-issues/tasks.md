## 1. 修复分组组件名称

- [x] 1.1 在 `schemaFactory.ts` 中将所有 `'x-component': 'Collapse.Item'` 改为 `'x-component': 'CollapseItem'`
- [x] 1.2 验证分组名称正确显示（基础设置、静态数据配置、数据列配置）

## 2. 修复 BusinessTable Behavior 名称

- [x] 2.1 修改 `BusinessTable/index.tsx` 中的 Behavior `name: 'ArrayTableSource'` 为 `name: 'BusinessTable'`
- [x] 2.2 验证 BusinessTable 配置修改后画布实时更新

## 3. 添加 ArrayItems.Item 包装器

- [x] 3.1 在 `optionSchema` 的 `datasource.items` 中添加 `'x-component': 'ArrayItems.Item'`
- [x] 3.2 在 `checkboxSchema` 的 `datasource.items` 中添加 `'x-component': 'ArrayItems.Item'`
- [x] 3.3 为 ArrayItems.Item 添加样式：`style: { padding: '8px', border: '1px solid #eee', marginBottom: '8px' }`
- [x] 3.4 验证 BusinessSelect 选项配置修改后画布实时更新
- [x] 3.5 验证 BusinessRadio 选项配置修改后画布实时更新
- [x] 3.6 验证 BusinessCheckbox 选项配置修改后画布实时更新

## 4. 修复 Table 组件 key 更新逻辑

- [x] 4.1 修改 `BusinessTable/index.tsx` 中的 `tableKey` 生成逻辑，使用 `JSON.stringify(columns)` 或移除 key 依赖
- [x] 4.2 验证列名修改后画布实时更新

## 5. 创建 TableColumnSetter 自定义设置器

- [x] 5.1 创建文件 `src/components/setters/TableColumnSetter.tsx`
- [x] 5.2 实现弹窗状态管理（visible、tempColumns）
- [x] 5.3 实现 handleOpen 打开弹窗（深拷贝当前数据）
- [x] 5.4 实现 handleSave 保存并写回 AST
- [x] 5.5 实现编辑器表格列定义（列标题、字段名、控件类型、操作）
- [x] 5.6 实现添加新列功能
- [x] 5.7 实现删除列功能（带确认）
- [x] 5.8 使用 `observer` 包装组件确保响应式

## 6. 注册和使用 TableColumnSetter

- [x] 6.1 在 `builder.tsx` 中导入 `TableColumnSetter`
- [x] 6.2 通过 `SettingsForm.registerBuiltinComponents({ TableColumnSetter })` 注册
- [x] 6.3 修改 `tableSchema` 中的 `columns` 配置，将 `'x-component': 'ArrayItems'` 改为 `'x-component': 'TableColumnSetter'`
- [x] 6.4 验证点击"配置数据列"按钮打开弹窗
- [x] 6.5 验证弹窗中配置保存到画布更新

## 7. 测试验证

- [x] 7.1 验证所有分组名称正确显示
- [x] 7.2 验证 BusinessTable 列配置在弹窗中正常编辑
- [x] 7.3 验证 BusinessSelect/Radio/Checkbox 选项配置实时更新
- [x] 7.4 验证 BusinessTable 列配置实时更新
- [x] 7.5 运行 `pnpm lint` 确保代码规范
- [x] 7.6 运行 `pnpm build` 确保编译通过
