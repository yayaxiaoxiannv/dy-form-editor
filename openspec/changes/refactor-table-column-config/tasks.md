## 1. 组件实现

- [x] 1.1 创建 `src/components/setters/ColumnAdvancedSetter.tsx` 文件
- [x] 1.2 实现组件基础结构：接收 `value` 和 `onChange` 属性，使用 `useState` 管理 `visible` 和 `tempData`
- [x] 1.3 实现 `handleOpen` 函数：打开弹窗时深拷贝 `props.value` 到 `tempData`
- [x] 1.4 实现 `handleSave` 函数：将 `tempData` 写回 `props.onChange` 并关闭弹窗
- [x] 1.5 实现选项辅助函数：`updateOption`、`removeOption`、`addOption`
- [x] 1.6 实现弹窗 UI：动态数据源接口输入框、静态选项列表区域、添加/删除按钮
- [x] 1.7 添加样式：选项列表区域设置 `maxHeight: 300` 和 `overflowY: 'auto'`

## 2. Schema 修改

- [x] 2.1 打开 `src/materials/schemaFactory.ts`，定位到 `tableSchema`
- [x] 2.2 修改 `columnGroup.columns.items.properties`，添加 `layoutWrapper` 垂直布局层
- [x] 2.3 将原有横向布局的字段（`title`、`name`、`type`）移入 `layoutWrapper.properties`
- [x] 2.4 修改字段的 `x-decorator-props`：设置 `layout: 'horizontal'`、`labelWidth: 70`、`labelAlign: 'left'`
- [x] 2.5 添加 `advancedProps` 字段：配置 `x-component: 'ColumnAdvancedSetter'` 和 `x-reactions` 联动逻辑
- [x] 2.6 添加 `actions` 字段：包含 `moveUp`、`moveDown`、`remove` 操作按钮
- [x] 2.7 确保 `ArrayItems.Addition` 按钮配置正确

## 3. 全局注册

- [x] 3.1 打开 `src/routes/builder.tsx`（或全局组件注册文件）
- [x] 3.2 导入 `ColumnAdvancedSetter` 组件
- [x] 3.3 在 `SettingsForm.registerBuiltinComponents` 中注册 `ColumnAdvancedSetter`

## 4. 验证与测试

- [x] 4.1 启动开发服务器：`pnpm dev`
- [x] 4.2 在画布中添加 BusinessTable 组件
- [x] 4.3 测试基础配置：新增列、修改列名称、字段名、控件类型
- [x] 4.4 测试联动显示：切换控件类型为 `select`/`radio`/`checkbox` 时，"配置子表单数据源"按钮应显示；切换为 `text`/`date` 时应隐藏
- [x] 4.5 测试弹窗功能：打开弹窗、添加/修改/删除选项、确认保存
- [x] 4.6 测试取消操作：打开弹窗修改数据后点击取消，外部表单应保持不变
- [x] 4.7 测试数据持久化：保存表单后重新打开，高级配置数据应正确回显
- [x] 4.8 运行 ESLint：`pnpm lint`，确保无代码规范问题
