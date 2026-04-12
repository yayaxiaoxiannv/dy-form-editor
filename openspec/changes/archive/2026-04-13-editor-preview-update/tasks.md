## 1. 移除查看 Schema 功能

- [x] 1.1 删除 `SchemaToolbar` 中的"查看 Schema"按钮
- [x] 1.2 移除 `exportVisible` 和 `schemaCode` 相关状态（仅用于导出弹窗的部分）
- [x] 1.3 删除导出 Schema 的弹窗 Modal 组件
- [x] 1.4 清理相关的导入语句和未使用的变量

## 2. 重构预览弹窗组件

- [x] 2.1 在 `SchemaToolbar` 中导入 `@dy-form/components` 的 `DynamicForm` 和 `MobileDynamicForm`
- [x] 2.2 移除 `PreviewWidget` 组件的导入和使用
- [x] 2.3 在预览弹窗内部添加视口切换按钮组（PC 端/移动端）
- [x] 2.4 实现预览弹窗内的视口模式状态管理
- [x] 2.5 根据视口模式条件渲染 `DynamicForm` 或 `MobileDynamicForm`

## 3. 优化预览弹窗布局样式

- [x] 3.1 将预览弹窗宽度从 800px 调整为 1200px
- [x] 3.2 实现 PC 端预览的全宽居中布局
- [x] 3.3 实现移动端预览的窄宽居中布局（max-w-md）
- [x] 3.4 为移动端预览添加卡片式样式（白色背景、圆角、阴影）
- [x] 3.5 为移动端预览添加灰色页面背景

## 4. 样式和依赖项配置

- [x] 4.1 导入 `antd/dist/antd.css` 样式
- [x] 4.2 导入 `@dy-form/components` 的桌面端样式 `styles/desktop.less`
- [x] 4.3 导入 `@dy-form/components` 的移动端样式 `styles/mobile.less`
- [x] 4.4 确保 `@dy-form/components` 依赖已正确配置

## 5. 清理和验证

- [x] 5.1 移除不再使用的 `PreviewWidget` 组件文件或保留供其他功能使用
- [x] 5.2 验证预览功能在 PC 端模式下正常渲染
- [x] 5.3 验证预览功能在移动端模式下正常渲染
- [x] 5.4 验证视口切换功能正常工作
- [x] 5.5 验证"查看业务 DSL"功能仍然正常工作
- [x] 5.6 运行 TypeScript 类型检查确保无编译错误
- [x] 5.7 运行 ESLint 检查确保代码规范
