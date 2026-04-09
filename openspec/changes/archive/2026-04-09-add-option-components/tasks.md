## 1. 扩展 Schema Factory

- [x] 1.1 在 `schemaFactory.ts` 中添加 `optionSchema` 定义
- [x] 1.2 实现 `mode` 配置项（单选/多选模式）
- [x] 1.3 实现 `showSearch` 配置项（支持搜索）
- [x] 1.4 实现 `datasource` 配置项（使用 DataSourceSetter）
- [x] 1.5 实现 `$datasource` 和 `$change` 配置项

## 2. BusinessSelect 组件实现

- [x] 2.1 创建 `packages/editor/src/materials/BusinessSelect/` 目录
- [x] 2.2 复制 `BusinessInput/styles.css` 到 `BusinessSelect/styles.css`
- [x] 2.3 实现 `BusinessSelect/index.tsx` 视图层（支持单选/多选、搜索）
- [x] 2.4 实现 `BusinessSelect.Behavior`（使用 optionSchema）
- [x] 2.5 实现 `BusinessSelect.Resource`（默认配置带示例选项）

## 3. BusinessRadio 组件实现

- [x] 3.1 创建 `packages/editor/src/materials/BusinessRadio/` 目录
- [x] 3.2 复制 `BusinessInput/styles.css` 到 `BusinessRadio/styles.css`
- [x] 3.3 实现 `BusinessRadio/index.tsx` 视图层
- [x] 3.4 实现 `BusinessRadio.Behavior`（从 optionSchema 剔除不适用属性）
- [x] 3.5 实现 `BusinessRadio.Resource`（默认配置带示例选项）

## 4. 注册组件到编辑器

- [x] 4.1 在 `builder.tsx` 中导入 BusinessSelect 和 BusinessRadio
- [x] 4.2 在左侧物料区添加新组件到合适的分组
- [x] 4.3 在 `ComponentTreeWidget.components` 中注册两个组件
- [x] 4.4 验证属性面板正确显示 DataSourceSetter

## 5. 验证与测试

- [x] 5.1 运行 TypeScript 编译检查 (`pnpm build`)
- [x] 5.2 运行 ESLint 检查 (`pnpm lint`)
- [x] 5.3 验证 BusinessSelect 单选模式功能
- [x] 5.4 验证 BusinessSelect 多选模式功能
- [x] 5.5 验证 BusinessSelect 搜索功能
- [x] 5.6 验证 datasource 使用 DataSourceSetter 正确配置
- [x] 5.7 验证 BusinessRadio 单选功能
- [x] 5.8 验证 BusinessRadio 属性面板不显示 mode/showSearch/allowClear
