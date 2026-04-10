## 1. Schema Factory 重构

- [x] 1.1 修改 `schemaFactory.ts` 中的 `formElementSchema`，将「表单名 (Name)」改为「字段名」
- [x] 1.2 移除 `optionSchema` 中的 `showSearch` 和 `placeholder` 配置项
- [x] 1.3 移除 `optionSchema` 中的 `$datasource` 和 `$change` 配置项
- [x] 1.4 为 `checkboxSchema` 添加分组结构（字段配置、静态选项数据）
- [x] 1.5 为 `tableSchema` 添加分组结构（字段配置、列配置）
- [x] 1.6 为所有标准组件 schema 添加分组支持（使用 `type: 'void'` + `x-component: 'Collapse'`）

## 2. BusinessCheckbox 组件优化

- [x] 2.1 修改 `BusinessCheckbox/index.tsx`，移除提示信息相关渲染逻辑
- [x] 2.2 修改 `BusinessCheckbox/index.tsx`，移除搜索功能支持
- [x] 2.3 修改 `BusinessCheckbox/index.tsx`，调整「全选」按钮布局（与标题同行，右对齐）
- [x] 2.4 更新 `BusinessCheckbox.Behavior` 中的 `propsSchema`，使用新的分组 schema
- [x] 2.5 更新 `BusinessCheckbox.Resource` 中的默认配置，移除不必要的属性

## 3. BusinessTable 组件优化

- [x] 3.1 修改 `BusinessTable/index.tsx`，确保 `columns` 配置修改后实时同步到画布
- [x] 3.2 修改 `BusinessTable/index.tsx`，确保 `bordered` 配置修改后实时同步到画布
- [x] 3.3 更新 `BusinessTable.Behavior` 中的 `propsSchema`，使用新的分组 schema
- [x] 3.4 更新 `BusinessTable.Resource` 中的默认配置，`columns` 默认为空数组
- [ ] 3.5 验证列配置的动态增删交互（使用 `ArrayItems` 组件）

## 4. 其他标准组件更新

- [x] 4.1 更新 `BusinessRadio` 的 `propsSchema`，添加分组结构
- [x] 4.2 更新 `BusinessSelect` 的 `propsSchema`，添加分组结构
- [x] 4.3 更新 `BusinessInput` 的 `propsSchema`，添加分组结构（字段配置）
- [x] 4.4 更新 `BusinessDate` 的 `propsSchema`，添加分组结构
- [x] 4.5 更新 `BusinessDateRange` 的 `propsSchema`，添加分组结构

## 5. 画布清理

- [x] 5.1 检查并移除所有组件 Resource 中的默认画布配置（不必要的属性）
- [x] 5.2 验证新拖入画布的组件不包含默认配置

## 6. 测试验证

- [x] 6.1 验证 BusinessCheckbox 的「全选」按钮布局正确
- [x] 6.2 验证 BusinessCheckbox 配置面板无 placeholder 和 showSearch 选项
- [x] 6.3 验证 BusinessTable 列配置修改后画布实时更新
- [x] 6.4 验证 BusinessTable 边框配置修改后画布实时更新
- [x] 6.5 验证所有标准组件的配置面板分组显示正确
- [x] 6.6 验证静态选项数据的动态增删交互正常
- [x] 6.7 运行 `pnpm lint` 确保代码规范
- [x] 6.8 运行 `pnpm build` 确保编译通过
