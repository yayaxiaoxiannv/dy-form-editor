## 1. 创建 FormBlock 组件结构

- [x] 1.1 创建目录 `packages/editor/src/materials/FormBlock/`
- [x] 1.2 创建 `packages/editor/src/materials/FormBlock/index.tsx` 文件
- [x] 1.3 创建 `packages/editor/src/materials/FormBlock/styles.css` 文件（用于响应式样式和嵌套隔离）

## 2. 实现 FormBlock 视图层

- [x] 2.1 编写 FormBlock 组件的 React 函数式组件结构
- [x] 2.2 实现容器外壳样式：border、background、padding、margin、borderRadius
- [x] 2.3 实现标题区域渲染（当 title 存在时显示）
- [x] 2.4 实现 24 栏 CSS Grid 布局容器（`gridTemplateColumns: repeat(24, 1fr)`）
- [x] 2.5 为嵌套 FormBlock 添加样式隔离（`.form-block-grid .form-block-grid` 选择器）
- [x] 2.6 添加 `data-grid-item` 类名到子元素容器，用于 CSS 媒体查询

## 3. 实现 FormBlock 行为规约

- [x] 3.1 使用 `createBehavior` 创建 FormBlock 的行为定义
- [x] 3.2 配置 `name: 'FormBlock'` 和 selector 逻辑
- [x] 3.3 设置 `designerProps.droppable: true` 允许作为容器（支持无限嵌套）
- [x] 3.4 定义 `propsSchema` 仅暴露 `id`、`name`、`title` 三个属性
- [x] 3.5 为每个属性配置 FormItem 装饰器和 Input 组件

## 4. 实现 FormBlock 初始资源

- [x] 4.1 使用 `createResource` 创建 FormBlock 的资源定义
- [x] 4.2 配置图标为 `CardSource` 或自定义 icon
- [x] 4.3 设置默认 `title: '新建业务区块'`
- [x] 4.4 设置默认 `name` 为随机生成的字符串（如 `block_xxxxxx`）

## 5. 导出和注册组件

- [x] 5.1 在 `index.tsx` 中导出 FormBlock 组件及其 Behavior 和 Resource
- [x] 5.2 修改 `packages/editor/src/routes/builder.tsx` 导入 FormBlock
- [x] 5.3 在现有 CompositePanel 最前面添加"标准组件"分组（`<CompositePanel.Item title="标准组件" icon={<AppstoreOutlined />} />`）
- [x] 5.4 在"标准组件"分组内添加 `<ResourceWidget title="容器组件" sources={[FormBlock]} />`
- [x] 5.5 在 ComponentTreeWidget 的 components 字典中注册 FormBlock

## 6. 实现子元素 span 配置支持

- [x] 6.1 创建示例子组件（如 CustomInput）用于验证 span 配置
- [x] 6.2 在示例子组件的 Behavior 中添加 `span` 属性配置（enum: [8, 12, 24], default: 24）
- [x] 6.3 在示例子组件的视图中通过 `gridColumn: span ${props.span}` 应用占位
- [x] 6.4 在 CSS 文件中添加媒体查询 `@media (max-width: 768px)` 覆盖移动端布局

## 7. 实现设计器视口切换功能

- [x] 7.1 修改 `packages/editor/src/components/SchemaToolbar.tsx` 添加视口切换按钮组
- [x] 7.2 实现切换状态管理（useState + localStorage 持久化）
- [x] 7.3 在 builder.tsx 中根据视口状态设置 Viewport 容器宽度
- [x] 7.4 添加 PC 端（100%）和移动端（375px）的样式类
- [x] 7.5 确保切换视口时不影响拖拽和选中状态

## 8. 实现预览组件视口切换功能

- [x] 8.1 修改 `packages/editor/src/components/PreviewWidget.tsx` 添加视口切换按钮
- [x] 8.2 实现预览组件内部的切换状态管理
- [x] 8.3 通过 CSS 类名控制预览容器宽度
- [x] 8.4 确保关闭预览后重置为 PC 端视口

## 9. 测试与验证

- [x] 9.1 启动开发服务器 `pnpm dev`
- [x] 9.2 验证 FormBlock 可以从物料区拖拽到画布
- [x] 9.3 验证 FormBlock 的属性面板仅显示 id、name、title 三个配置项
- [x] 9.4 验证可以将其他组件拖入 FormBlock 内
- [x] 9.5 验证 FormBlock 可以嵌套（FormBlock 内再拖入 FormBlock）
- [x] 9.6 验证子组件的 span 配置在 PC 端生效
- [x] 9.7 验证设计器视口切换功能（PC 端/移动端按钮）
- [x] 9.8 验证移动端视口下布局正确响应（窗口宽度 ≤ 768px 或容器宽度受限）
- [x] 9.9 验证预览组件的视口切换功能
- [x] 9.10 验证 Schema 导出/导入功能正常
- [x] 9.11 运行 `pnpm lint` 确保无代码规范问题

## 10. 文档与清理

- [x] 10.1 在组件文件顶部添加 JSDoc 注释说明用途
- [x] 10.2 清理未使用的导入和变量
- [x] 10.3 确保所有 TypeScript 类型定义完整
- [x] 10.4 提交代码前运行 `pnpm build` 确保无编译错误
