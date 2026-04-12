## 1. 代码修改

- [x] 1.1 打开 `packages/editor/src/materials/BusinessRadio/index.tsx`
- [x] 1.2 导入 `optionSchema`：`import { optionSchema } from '../schemaFactory';`
- [x] 1.3 移除 `radioSchema` 常量定义（包括 `basicGroup` 和 `dataGroup`）
- [x] 1.4 修改 `BusinessRadio.Behavior.designerProps.propsSchema.properties` 为 `{ basicGroup: optionSchema.basicGroup, dataGroup: optionSchema.dataGroup }`

## 2. 验证与测试

- [x] 2.1 启动开发服务器：`pnpm dev`
- [x] 2.2 测试 `BusinessRadio` 配置面板：确认显示"基础设置"和"静态数据配置"两个分组
- [x] 2.3 测试静态数据配置：添加/删除/排序选项，保存后检查 AST
- [x] 2.4 测试动态数据源标识：在"基础设置"中配置 `$datasource`，保存后检查 AST
- [x] 2.5 对比 `BusinessCheckbox`：确认两者配置面板结构一致
- [x] 2.6 运行 ESLint：`pnpm lint`，确保无代码规范问题
