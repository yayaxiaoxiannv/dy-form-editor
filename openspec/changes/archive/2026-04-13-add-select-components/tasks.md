## 1. 实现 DSelect 组件

- [x] 1.1 创建 `packages/form-components/src/desktop/components/DSelect.tsx` 文件
- [x] 1.2 实现单选模式（`mode='single'`）逻辑
- [x] 1.3 实现多选模式（`mode='multiple'`）逻辑
- [x] 1.4 实现搜索功能（`showSearch` 属性）
- [x] 1.5 实现本地数据源渲染
- [x] 1.6 实现远程数据源支持（通过 `$datasource`）
- [x] 1.7 实现禁用状态（`disabled` 属性）
- [x] 1.8 实现联动事件处理（`$change` 事件）
- [x] 1.9 添加 TypeScript 类型定义

## 2. 实现 DRadio 组件

- [x] 2.1 创建 `packages/form-components/src/desktop/components/DRadio.tsx` 文件
- [x] 2.2 实现单选组渲染逻辑
- [x] 2.3 实现本地数据源渲染
- [x] 2.4 实现禁用选项支持（datasource 中单项的 `disabled`）
- [x] 2.5 实现整体禁用状态（`disabled` 属性）
- [x] 2.6 实现联动事件处理（`$change` 事件）
- [x] 2.7 添加 TypeScript 类型定义

## 3. 实现 DCheckbox 组件

- [x] 3.1 创建 `packages/form-components/src/desktop/components/DCheckbox.tsx` 文件
- [x] 3.2 实现多选框组渲染逻辑
- [x] 3.3 实现全选功能（`useCheckAll` 属性）
- [x] 3.4 实现本地数据源渲染
- [x] 3.5 实现禁用选项支持
- [x] 3.6 实现整体禁用状态
- [x] 3.7 实现联动事件处理
- [x] 3.8 添加 TypeScript 类型定义

## 4. 实现移动端皮肤样式

- [x] 4.1 创建 `packages/form-components/src/styles/select.mobile.less` 文件
- [x] 4.2 定义 `.mobile_dy_form` 作用域
- [x] 4.3 实现 Select 组件移动端样式（单选/多选/搜索）
- [x] 4.4 实现 Radio 组件移动端样式（单选组）
- [x] 4.5 实现 Checkbox 组件移动端样式（多选/全选）
- [x] 4.6 使用 shadcn/ui 风格（zinc 色系、blue-500 强调色、6px 圆角）
- [x] 4.7 在 `mobile.less` 中添加 `@import './select.mobile.less'`

## 5. 更新组件注册表和导出

- [x] 5.1 在 `registry.ts` 中注册 `DSelect` 组件
- [x] 5.2 在 `registry.ts` 中注册 `DRadio` 组件
- [x] 5.3 在 `registry.ts` 中注册 `DCheckbox` 组件
- [x] 5.4 在 `desktop/index.ts` 中导出新增组件
- [x] 5.5 在 `mobile/registry.ts` 中注册移动端组件（如需要）
- [x] 5.6 在 `mobile/index.ts` 中导出移动端组件

## 6. 更新预览页面

- [x] 6.1 修改 `packages/form-preview/src/routes/preview.index.tsx`
- [x] 6.2 导入 `selectFormSchema`、`selectFormEvents`、`selectFormDefaultValues`
- [x] 6.3 更新页面标题为"选项类表单预览"
- [x] 6.4 配置 `DynamicForm` 使用选项类 Mock 数据

## 7. 验证和测试

- [ ] 7.1 运行 `pnpm run dev:editor` 启动编辑器开发服务器
- [ ] 7.2 访问预览页面验证单选功能
- [ ] 7.3 验证多选功能
- [ ] 7.4 验证远程数据源加载
- [ ] 7.5 验证单选组功能
- [ ] 7.6 验证移动端样式显示效果
- [x] 7.7 运行 `pnpm lint` 检查代码规范
- [x] 7.8 修复 TypeScript 类型错误（如有）
