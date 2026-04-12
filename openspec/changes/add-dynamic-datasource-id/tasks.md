## 1. ColumnAdvancedSetter 修改

- [x] 1.1 打开 `ColumnAdvancedSetter.tsx`，定位到弹窗中的动态数据源配置部分
- [x] 1.2 修改标签文字：将 `<h4>动态数据源接口 (API)</h4>` 改为 `<h4>动态数据源标识</h4>`
- [x] 1.3 修改占位符文本：从"请输入获取数据的接口地址，如 /api/v1/dict"改为"请输入数据源标识，如 dict_type"

## 2. Option Schema 修改

- [x] 2.1 打开 `schemaFactory.ts`，定位到 `optionSchema`
- [x] 2.2 在 `optionSchema.basicGroup.properties` 中添加 `$datasource` 字段配置
- [x] 2.3 配置字段属性：`title: '动态数据源标识'`、`type: 'string'`、`x-component: 'Input'`
- [x] 2.4 确保 `$datasource` 字段在 `mode` 字段之后、`dataGroup` 之前

## 3. 验证与测试

- [x] 3.1 启动开发服务器：`pnpm dev`
- [x] 3.2 测试 `select` 组件：在基础设置中配置动态数据源标识，保存后检查 AST
- [x] 3.3 测试 `radio` 组件：在基础设置中配置动态数据源标识，保存后检查 AST
- [x] 3.4 测试 `checkbox` 组件：在基础设置中配置动态数据源标识，保存后检查 AST
- [x] 3.5 测试表格列子表单：打开弹窗，确认标签文字已改为"动态数据源标识"
- [x] 3.6 运行 ESLint：`pnpm lint`，确保无代码规范问题
