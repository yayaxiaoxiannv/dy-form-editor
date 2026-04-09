## 1. 依赖安装与配置

- [x] 1.1 在 `@dy-form/editor` 子项目中安装 Formily 核心依赖：`@formily/core`、`@formily/react`、`@formily/antd`
- [x] 1.2 安装 Designable 编排引擎依赖：`@designable/core`、`@designable/react`、`@designable/formily-antd`
- [x] 1.3 验证依赖安装成功，无版本冲突

## 2. 引擎实例化与上下文挂载

- [x] 2.1 创建 `FormBuilder.tsx` 组件，实现引擎实例化逻辑（使用 `useMemo`）
- [x] 2.2 引入 `antd/dist/antd.css` 和 `@designable/react` 样式
- [x] 2.3 使用 `<Designer>` 组件包裹工作区，注入引擎实例
- [x] 2.4 实现基础布局容器（100vh 高度，flex column 方向）

## 3. 路由配置

- [x] 3.1 在 `packages/editor/src/routes/` 下创建 `builder.tsx` 路由文件
- [x] 3.2 配置 `/builder` 路由指向 FormBuilder 组件
- [x] 3.3 运行 TanStack Router 代码生成，更新 `routeTree.gen.ts`
- [x] 3.4 验证路由可访问（访问 `http://localhost:5173/builder`）

## 4. 三栏式工作区布局

- [x] 4.1 创建左侧物料区组件（`SourceWidget.tsx`）
- [x] 4.2 创建中间画布区组件（`Workspace.tsx`）
- [x] 4.3 创建右侧属性面板区组件（`SettingPanel.tsx`）
- [x] 4.4 实现三栏 Flexbox 布局，各区域可调整宽度
- [x] 4.5 添加占位文本和基础样式，验证布局正确性

## 5. 物料与画布集成

- [x] 5.1 在物料区集成 `@designable/formily-antd` 提供的标准物料
- [x] 5.2 在画布区渲染 `Designer` 的画布组件
- [x] 5.3 配置属性面板与画布选中态联动
- [x] 5.4 测试拖拽功能：从物料区拖拽 Input 到画布

## 6. Schema 预览与导出

- [x] 6.1 创建 Schema 预览面板组件
- [x] 6.2 实现表单 Schema 实时序列化为 JSON
- [x] 6.3 实现导出功能：生成 `form-schema.json` 文件并触发下载
- [x] 6.4 验证导出的 Schema 可被 Formily 正确解析

## 7. 测试与验证

- [x] 7.1 运行 `pnpm lint` 检查代码规范
- [x] 7.2 在开发环境测试完整拖拽流程
- [x] 7.3 运行 `pnpm build:editor` 验证生产构建无错误
- [x] 7.4 编写简单的功能测试用例
