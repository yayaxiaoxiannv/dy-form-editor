## 1. 核心转换逻辑实现

- [x] 1.1 创建 `packages/editor/src/transformer/dsl2schema.ts` 文件
- [x] 1.2 实现 `transformDSLToSchema` 函数：将 DSL 数组转换为 Formily JSON Schema
- [x] 1.3 实现 `extractFormElement` 函数：处理单个表单元素的 Schema 转换
- [x] 1.4 实现容器组件递归逻辑：处理 `TFormBlock` 的 `children` 嵌套
- [x] 1.5 实现选项类组件的数据源处理：`datasource` 和 `$datasource` 字段映射
- [x] 1.6 导出转换函数供外部使用

## 2. 编辑器 UI 集成

- [x] 2.1 在 `SchemaToolbar.tsx` 中添加"导入 DSL"按钮
- [x] 2.2 实现导入弹窗组件：包含大文本输入框和操作按钮
- [x] 2.3 实现 DSL 粘贴导入逻辑：JSON 解析 → DSL 校验 → Schema 转换 → TreeNode 转换
- [x] 2.4 集成 `transformToTreeNode` 将 Schema 转换为 Designable TreeNode
- [x] 2.5 使用 `engine.setCurrentTree` 替换当前画布树结构
- [x] 2.6 添加导入成功/失败的 message 提示

## 3. 错误处理与校验

- [x] 3.1 实现 DSL 格式校验函数：检查必需字段和类型
- [x] 3.2 添加 JSON 解析异常捕获和用户友好提示
- [x] 3.3 实现不支持组件类型的警告日志输出
- [x] 3.4 处理空 DSL 和边界情况

## 4. 测试与验证

- [ ] 4.1 编写单元测试：验证 `transformDSLToSchema` 转换正确性
- [ ] 4.2 编写集成测试：验证完整导入流程（DSL → Schema → TreeNode → DSL 循环）
- [x] 4.3 手动测试：在编辑器中测试导入各种类型的表单组件
- [ ] 4.4 验证导入/导出对称性：导出后再导入应保持结构一致

## 5. 文档与清理

- [x] 5.1 为转换函数添加 JSDoc 注释
- [x] 5.2 更新 `packages/editor/src/transformer/index.ts` 导出新增函数
- [x] 5.3 清理调试代码和临时日志
- [ ] 5.4 运行 `pnpm lint` 和 `pnpm test` 确保无错误
