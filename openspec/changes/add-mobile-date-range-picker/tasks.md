## 1. 实现 DMobileDateRangePicker 组件

- [x] 1.1 创建 `packages/form-components/src/mobile/components/DMobileDateRangePicker.tsx` 文件
- [x] 1.2 实现开始日期和结束日期分开选择的 UI
- [x] 1.3 实现一次只打开一个日历的逻辑
- [x] 1.4 实现受控组件模式（value 和 onChange）
- [x] 1.5 实现日期范围模式（picker='date'）
- [x] 1.6 实现月份范围模式（picker='month'）
- [x] 1.7 实现自定义格式支持（format 属性）
- [x] 1.8 实现禁用状态（disabled 属性）
- [x] 1.9 实现联动事件处理（$change 事件）
- [x] 1.10 添加 TypeScript 类型定义

## 2. 创建 mobileRegistry

- [x] 2.1 创建 `packages/form-components/src/mobile/mobileRegistry.ts` 文件
- [x] 2.2 注册 DMobileDateRangePicker 组件
- [x] 2.3 复用 desktop 组件作为回退（DInput、DSelect 等）
- [x] 2.4 导出 mobileRegistry

## 3. 更新移动端 DynamicForm

- [x] 3.1 修改 `mobile/DynamicForm.tsx` 使用 mobileRegistry
- [x] 3.2 确保桌面端 DynamicForm 不受影响

## 4. 更新预览页面

- [ ] 4.1 修改 `packages/form-preview/src/routes/mobile.index.tsx`
- [ ] 4.2 验证移动端日期范围选择器效果
- [ ] 4.3 验证开始日期和结束日期分开选择

## 5. 验证和测试

- [ ] 5.1 运行 `pnpm run dev:editor` 启动编辑器开发服务器
- [ ] 5.2 访问移动端预览页面验证日期范围选择功能
- [ ] 5.3 验证一次只打开一个日历
- [ ] 5.4 验证不同 picker 模式（date/month）
- [x] 5.5 运行 `pnpm lint` 检查代码规范
- [x] 5.6 修复 TypeScript 类型错误（如有）
