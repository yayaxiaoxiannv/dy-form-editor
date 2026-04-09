## 1. 样式引入

- [x] 1.1 在 `builder.tsx` 中引入 `@designable/react/dist/designable.react.umd.production.css` 样式
- [x] 1.2 验证样式加载正确，无冲突

## 2. 布局组件导入

- [x] 2.1 从 `@designable/react` 导入 `StudioPanel`、`CompositePanel`、`Workspace`、`Workbench`、`ViewportPanel`、`SettingsPanel` 组件
- [x] 2.2 移除第一阶段的简单布局代码

## 3. 三栏布局结构

- [x] 3.1 使用 `StudioPanel` 包裹全局布局
- [x] 3.2 添加 `CompositePanel` 作为左侧面板，包含"组件"和"大纲树"两个 Tab
- [x] 3.3 添加 `Workspace` 和 `Workbench` 作为中间画布区
- [x] 3.4 添加 `ViewportPanel` 作为视口容器
- [x] 3.5 添加 `SettingsPanel` 作为右侧属性面板

## 4. 占位内容填充

- [x] 4.1 在左侧"组件"Tab 添加占位文本（阶段三将注入物料）
- [x] 4.2 在左侧"大纲树"Tab 添加占位文本（阶段四将渲染 AST 树）
- [x] 4.3 在画布区添加占位文本（阶段三将渲染拖拽画布）
- [x] 4.4 在右侧属性面板添加占位文本（阶段四将渲染属性表单）

## 5. 功能验证

- [x] 5.1 验证三栏布局渲染正确
- [x] 5.2 验证左侧面板 Tab 切换功能
- [x] 5.3 验证左右面板折叠/展开功能
- [x] 5.4 验证画布区视口容器正确接管 DOM 事件
- [x] 5.5 运行 `pnpm lint` 检查代码规范
- [x] 5.6 运行 `pnpm build` 验证生产构建
