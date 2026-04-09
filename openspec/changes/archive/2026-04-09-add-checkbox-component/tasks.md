## 1. 扩展 Schema Factory

- [x] 1.1 在 `schemaFactory.ts` 中从 `optionSchema` 派生 `checkboxSchema`
- [x] 1.2 剔除 `mode` 属性（复选框天然是多选）
- [x] 1.3 添加 `useCheckAll` 配置项（启用全选开关）

## 2. BusinessCheckbox 组件实现

- [x] 2.1 创建 `packages/editor/src/materials/BusinessCheckbox/` 目录
- [x] 2.2 复制 `BusinessInput/styles.css` 到 `BusinessCheckbox/styles.css`
- [x] 2.3 实现 `BusinessCheckbox/index.tsx` 视图层
- [x] 2.4 实现全选/半选状态计算逻辑
- [x] 2.5 实现全选按钮事件劫持（批量提交）
- [x] 2.6 实现 `BusinessCheckbox.Behavior`（使用 checkboxSchema）
- [x] 2.7 实现 `BusinessCheckbox.Resource`（默认配置）

## 3. 注册组件到编辑器

- [x] 3.1 在 `builder.tsx` 中导入 BusinessCheckbox
- [x] 3.2 在左侧物料区"选择组件"分组添加 BusinessCheckbox.Resource
- [x] 3.3 在 `ComponentTreeWidget.components` 中注册 BusinessCheckbox
- [x] 3.4 验证属性面板正确显示配置项

## 4. 验证与测试

- [x] 4.1 运行 TypeScript 编译检查 (`pnpm build`)
- [x] 4.2 运行 ESLint 检查 (`pnpm lint`)
- [x] 4.3 验证 BusinessCheckbox 多选功能
- [x] 4.4 验证 useCheckAll 配置（显示/隐藏全选按钮）
- [x] 4.5 验证全选按钮功能（全选/取消全选）
- [x] 4.6 验证半选状态（indeterminate）正确显示
- [x] 4.7 验证 string[] 数组格式正确提交
