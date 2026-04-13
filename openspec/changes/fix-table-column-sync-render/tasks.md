## 1. 代码修改

- [x] 1.1 修改 BusinessTable/index.tsx，为 Table 组件添加基于 columns 的 key 属性
- [x] 1.2 验证修改后列配置变化能触发画布重新渲染
- [x] 1.3 清理代码中已存在的 tableKey 变量，使用新的 key 机制

## 2. 验证测试

- [x] 2.1 启动编辑器开发服务器 (pnpm dev)
- [x] 2.2 拖入 BusinessTable 组件到画布
- [x] 2.3 配置多个列（设置 title、name、type 等属性）
- [x] 2.4 修改列名称，验证画布立即更新显示
- [x] 2.5 修改字段名，验证画布立即关联新字段
- [x] 2.6 新增/删除/调整列顺序，验证画布立即反映变化
- [x] 2.7 运行 lint 检查 (pnpm lint)

## 3. 代码审查

- [x] 3.1 确认改动符合设计文档
- [x] 3.2 确认代码符合项目规范（TypeScript、ESLint）
- [x] 3.3 提交变更
