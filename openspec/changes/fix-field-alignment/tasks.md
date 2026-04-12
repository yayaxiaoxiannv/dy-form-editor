## 1. 准备工作

- [x] 1.1 阅读 proposal.md 和 design.md，理解变更目标和设计方案
- [x] 1.2 确认 Ant Design Form、Row、Col 组件的导入路径

## 2. 修改 ColumnAdvancedSetter.tsx

- [x] 2.1 导入 Ant Design 的 Form、Row、Col 组件
- [x] 2.2 将静态选项列表的 flex 布局替换为 Form + Row + Col 布局
- [x] 2.3 设置 label 列宽度为 45%，value 列宽度为 45%，操作按钮宽度为 10%
- [x] 2.4 确保输入框使用统一的 size="small"
- [x] 2.5 验证删除按钮的垂直对齐

## 3. 修改 TableColumnSetter.tsx

- [x] 3.1 在选项数据配置弹窗中导入 Form、Row、Col 组件
- [x] 3.2 将选项数据配置的 Table 布局替换为 Form + Row + Col 布局
- [x] 3.3 使用与 ColumnAdvancedSetter 相同的宽度比例（45%/45%/10%）
- [x] 3.4 保持输入框样式和大小一致

## 4. 测试验证

- [ ] 4.1 启动开发服务器：`pnpm run dev:editor`
- [ ] 4.2 在表单编辑器中打开 BusinessSelect 或 BusinessRadio 的静态数据配置
- [ ] 4.3 在表单编辑器中打开 BusinessTable 的数据列配置，进入选项数据配置
- [ ] 4.4 验证两个弹窗中的 label 和输入框是否严格对齐
- [ ] 4.5 测试添加、编辑、删除选项的功能是否正常
- [ ] 4.6 在不同屏幕尺寸下验证布局表现

## 5. 代码清理

- [ ] 5.1 移除不再使用的样式代码
- [ ] 5.2 运行 ESLint 检查：`pnpm lint`
- [ ] 5.3 运行 TypeScript 类型检查：`pnpm run build:editor`
