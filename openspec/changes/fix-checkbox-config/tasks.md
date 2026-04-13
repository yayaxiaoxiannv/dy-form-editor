## 1. 配置文件更新

- [x] 1.1 修改 `packages/editor/src/materials/BusinessCheckbox/setting.ts`
- [x] 1.2 基于 `formElementSchema` 构建基础配置（移除 mode 字段）
- [x] 1.3 添加 `$datasource` 和 `useCheckAll` 字段
- [x] 1.4 复用 `optionSchema.dataGroup` 作为数据源配置

## 2. 验证配置面板

- [x] 2.1 启动编辑器开发服务器
- [ ] 2.2 在画布中添加复选框组件
- [ ] 2.3 验证属性面板显示所有配置字段
- [ ] 2.4 验证各配置字段的交互功能

## 3. 对比测试

- [ ] 3.1 对比复选框与选择器的配置面板
- [ ] 3.2 对比复选框与单选框的配置面板
- [ ] 3.3 确保配置字段一致性

## 4. 清理与提交

- [x] 4.1 运行 `pnpm lint` 检查代码规范
- [x] 4.2 运行 `pnpm test` 确保测试通过（110 个测试，包含新增的复选框专项测试）
- [ ] 4.3 提交代码并归档变更
