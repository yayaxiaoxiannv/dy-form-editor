## 1. 物料组件导入

- [x] 1.1 从 `@designable/formily-antd` 导入基础输入组件（Input、Password、NumberPicker、Text）
- [x] 1.2 从 `@designable/formily-antd` 导入选择组件（Select、Radio、Checkbox、Cascader）
- [x] 1.3 从 `@designable/formily-antd` 导入日期时间组件（DatePicker、TimePicker）
- [x] 1.4 从 `@designable/formily-antd` 导入布局组件（FormLayout、Card、Space）
- [x] 1.5 从 `@designable/react` 导入 `ResourceWidget`、`ComponentTreeWidget`、`OutlineTreeWidget`

## 2. 左侧物料区实现

- [x] 2.1 在"组件"Tab 添加 `ResourceWidget` 展示"基础输入"分组
- [x] 2.2 在"组件"Tab 添加 `ResourceWidget` 展示"选择组件"分组
- [x] 2.3 在"组件"Tab 添加 `ResourceWidget` 展示"日期时间"分组
- [x] 2.4 在"组件"Tab 添加 `ResourceWidget` 展示"布局组件"分组

## 3. 画布渲染区实现

- [x] 3.1 使用 `ComponentTreeWidget` 替换画布区占位 div
- [x] 3.2 配置 `ComponentTreeWidget` 的 `components` 属性，映射所有物料组件
- [x] 3.3 验证画布正确渲染 Form 根节点

## 4. 大纲树视图实现

- [x] 4.1 在"大纲树"Tab 添加 `OutlineTreeWidget` 组件
- [x] 4.2 配置 `OutlineTreeWidget` 绑定 AST 树
- [x] 4.3 验证大纲树正确显示组件层级结构
- [x] 4.4 验证大纲树节点选中与画布联动

## 5. 功能验证

- [x] 5.1 验证从物料区拖拽 Input 到画布
- [x] 5.2 验证从物料区拖拽 Card 到画布
- [x] 5.3 验证将 Input 拖拽到 Card 内部的嵌套功能
- [x] 5.4 验证大纲树节点选中联动
- [x] 5.5 运行 `pnpm lint` 检查代码规范
- [x] 5.6 运行 `pnpm build` 验证生产构建
