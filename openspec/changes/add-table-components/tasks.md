## 1. 实现 DTable 组件（桌面端）

- [x] 1.1 创建 `packages/form-components/src/desktop/components/DTable.tsx` 文件
- [x] 1.2 实现表格数据展示（使用 Ant Design Table）
- [x] 1.3 实现添加行功能
- [x] 1.4 实现删除行功能
- [x] 1.5 实现可编辑单元格（复用现有表单组件）
- [x] 1.6 实现远程数据源支持
- [x] 1.7 实现列宽度配置
- [x] 1.8 实现边框样式配置
- [x] 1.9 实现禁用插入配置
- [x] 1.10 实现联动事件处理
- [x] 1.11 添加 TypeScript 类型定义

## 2. 实现 DMobileTable 组件（移动端）

- [x] 2.1 创建 `packages/form-components/src/mobile/components/DMobileTable.tsx` 文件
- [x] 2.2 实现卡片布局展示行数据
- [x] 2.3 实现垂直布局字段（标签在上，输入框在下）
- [x] 2.4 实现必填标记（红色星号）
- [x] 2.5 实现添加卡片功能
- [x] 2.6 实现删除卡片功能（右上角删除按钮）
- [x] 2.7 实现计数徽章显示
- [x] 2.8 实现可编辑字段（复用现有表单组件）
- [x] 2.9 实现远程数据源支持
- [x] 2.10 实现联动事件处理
- [x] 2.11 添加 TypeScript 类型定义

## 3. 更新组件注册表和导出

- [x] 3.1 在 `desktop/registry.ts` 中注册 `DTable` 组件
- [x] 3.2 在 `desktop/index.ts` 中导出 `DTable` 组件
- [x] 3.3 在 `mobile/mobileRegistry.ts` 中注册 `DMobileTable` 组件
- [x] 3.4 在 `mobile/index.ts` 中导出 `DMobileTable` 组件

## 4. 更新预览页面

- [x] 4.1 修改 `packages/form-preview/src/routes/preview.index.tsx`
- [x] 4.2 导入 `tableFormSchema`、`tableFormEvents`、`tableFormDataSources`
- [x] 4.3 更新桌面端预览页面标题为"表格类表单预览"
- [x] 4.4 配置 `DynamicForm` 使用表格类 Mock 数据
- [x] 4.5 修改 `packages/form-preview/src/routes/mobile.index.tsx`
- [x] 4.6 更新移动端预览页面为表格类表单演示

## 5. 验证和测试

- [ ] 5.1 运行 `pnpm run dev:editor` 启动编辑器开发服务器
- [ ] 5.2 访问桌面端预览页面验证表格展示功能
- [ ] 5.3 验证添加、删除行功能
- [ ] 5.4 验证可编辑单元格功能
- [ ] 5.5 验证远程数据源加载
- [ ] 5.6 访问移动端预览页面验证卡片布局
- [x] 5.7 运行 `pnpm lint` 检查代码规范
- [x] 5.8 修复 TypeScript 类型错误（如有）
