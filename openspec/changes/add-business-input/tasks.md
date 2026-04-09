## 1. Schema Factory 实现

- [x] 1.1 创建 `packages/editor/src/materials/schemaFactory.ts` 文件
- [x] 1.2 实现 `layoutSchema`（span、layout 配置项）
- [x] 1.3 实现 `formElementSchema`（继承 layoutSchema，添加 title、name、placeholder 等）
- [x] 1.4 实现 `textSchema`（继承 formElementSchema，添加 prefix、suffix、$change、$valid）

## 2. BusinessInput 组件实现

- [x] 2.1 创建 `packages/editor/src/materials/BusinessInput/` 目录
- [x] 2.2 复制 `CustomInput/styles.css` 到 `BusinessInput/styles.css`
- [x] 2.3 实现 `BusinessInput/index.tsx` 视图层（支持 horizontal/vertical 布局）
- [x] 2.4 实现 `BusinessInput.Behavior`（使用 textSchema）
- [x] 2.5 实现 `BusinessInput.Resource`（默认配置）

## 3. 注册组件到编辑器

- [x] 3.1 在 `packages/editor/src/routes/builder.tsx` 中导入 BusinessInput 和 BusinessInput.Resource
- [x] 3.2 在 `ResourceWidget` 中注册 BusinessInput.Resource
- [x] 3.3 在 `ComponentTreeWidget.components` 中注册 BusinessInput 组件
- [x] 3.4 移除 CustomInput 和 CustomInput.Resource 的导入和注册

## 4. 清理旧代码

- [x] 4.1 删除 `packages/editor/src/materials/CustomInput/` 目录
- [x] 4.2 验证项目中无其他文件引用 CustomInput

## 5. 验证与测试

- [x] 5.1 启动开发服务器 (`pnpm dev`)
- [x] 5.2 验证 BusinessInput 可从物料区拖拽到画布
- [x] 5.3 验证属性面板显示所有配置项（title、name、placeholder、span、layout 等）
- [x] 5.4 验证 span 配置在 FormBlock 中正确生效
- [x] 5.5 验证 layout 配置（horizontal/vertical）正确渲染
- [x] 5.6 运行 TypeScript 编译检查 (`pnpm build`)
- [x] 5.7 运行 ESLint 检查 (`pnpm lint`)
