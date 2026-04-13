## 1. 编辑器物料组件实现

- [x] 1.1 创建 BusinessPersonSelect 目录结构 (index.tsx, setting.ts, styles.css)
- [x] 1.2 实现 BusinessPersonSelect 组件（复用 BusinessSelect 渲染逻辑）
- [x] 1.3 实现 personSelectSchema 配置（复用 formElementSchema，添加 deps 字段，**不包含** dataGroup）
- [x] 1.4 定义 Behavior 和 Resource

## 2. Transformer 转换逻辑实现

- [x] 2.1 在 registry.ts 中注册 personSelect ↔ BusinessPersonSelect 映射
- [x] 2.2 在 schema2dsl.ts 中添加 personSelect 类型转换逻辑
- [x] 2.3 在 dsl2schema.ts 中添加 personSelect 类型还原逻辑

## 3. 预览服务渲染器实现

- [x] 3.1 实现 DPersonSelect 组件（基于 DSelect 扩展）
- [x] 3.2 在 desktop/registry.ts 中注册 personSelect → DPersonSelect 映射
- [x] 3.3 在 desktop/index.ts 中导出 DPersonSelect 组件

## 4. 验证测试

- [x] 4.1 启动编辑器开发服务器 (pnpm dev:editor)
- [x] 4.2 验证物料面板显示"部门人员选择"组件
- [x] 4.3 验证拖拽组件到画布正常渲染
- [x] 4.4 验证配置面板正确显示（含 deps 配置项）
- [x] 4.5 验证 Schema 导出/导入功能
- [x] 4.6 运行 lint 检查 (pnpm lint)
- [x] 4.7 运行单元测试 (pnpm test)

## 5. 代码审查

- [x] 5.1 确认改动符合设计文档
- [x] 5.2 确认代码符合项目规范（TypeScript、ESLint）
- [x] 5.3 提交变更
