## 1. 实现 DDatePicker 组件

- [x] 1.1 创建 `packages/form-components/src/desktop/components/DDatePicker.tsx` 文件
- [x] 1.2 实现日期选择逻辑（picker='date'）
- [x] 1.3 实现周选择模式（picker='week'）
- [x] 1.4 实现月份选择模式（picker='month'）
- [x] 1.5 实现年份选择模式（picker='year'）
- [x] 1.6 实现自定义格式支持（format 属性）
- [x] 1.7 实现禁用状态（disabled 属性）
- [x] 1.8 实现联动事件处理（$change 事件）
- [x] 1.9 添加 TypeScript 类型定义

## 2. 实现 DDateRangePicker 组件

- [x] 2.1 创建 `packages/form-components/src/desktop/components/DDateRangePicker.tsx` 文件
- [x] 2.2 实现日期范围选择逻辑
- [x] 2.3 实现月份范围选择模式（picker='month'）
- [x] 2.4 实现禁用状态（disabled 属性）
- [x] 2.5 实现联动事件处理（$change 事件）
- [x] 2.6 添加 TypeScript 类型定义

## 3. 更新组件注册表和导出

- [x] 3.1 在 `desktop/registry.ts` 中注册 `DDatePicker` 组件
- [x] 3.2 在 `desktop/registry.ts` 中注册 `DDateRangePicker` 组件
- [x] 3.3 在 `desktop/index.ts` 中导出新增组件
- [x] 3.4 在 `mobile/registry.ts` 中注册新增组件
- [x] 3.5 在 `mobile/index.ts` 中导出新增组件

## 4. 更新预览页面

- [x] 4.1 修改 `packages/form-preview/src/routes/preview.index.tsx`
- [x] 4.2 导入 `dateFormSchema`、`dateFormEvents`、`dateFormDefaultValues`
- [x] 4.3 更新桌面端预览页面标题为"日期类表单预览"
- [x] 4.4 配置 `DynamicForm` 使用日期类 Mock 数据
- [x] 4.5 修改 `packages/form-preview/src/routes/mobile.index.tsx`
- [x] 4.6 更新移动端预览页面为日期类表单演示

## 5. 验证和测试

- [ ] 5.1 运行 `pnpm run dev:editor` 启动编辑器开发服务器
- [ ] 5.2 访问桌面端预览页面验证日期选择功能
- [ ] 5.3 验证不同 picker 模式（date/week/month/year）
- [ ] 5.4 验证日期范围选择功能
- [ ] 5.5 验证移动端预览页面
- [x] 5.6 运行 `pnpm lint` 检查代码规范
- [x] 5.7 修复 TypeScript 类型错误（如有）
