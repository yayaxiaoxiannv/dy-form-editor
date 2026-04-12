## 1. 代码修改

- [x] 1.1 打开 `packages/editor/src/materials/BusinessRadio/index.tsx`
- [x] 1.2 导入 `observer`：`import { observer } from '@formily/react';`
- [x] 1.3 使用 `observer` 包裹组件函数
- [x] 1.4 添加 `datasource` 数据清洗逻辑（参考 `BusinessCheckbox`）
- [x] 1.5 修改组件内部使用 `safeDatasource` 而非原始 `datasource`

## 2. 验证与测试

- [x] 2.1 启动开发服务器：`pnpm dev`
- [x] 2.2 测试静态数据配置立即更新：修改选项后画布立即显示变化
- [x] 2.3 测试添加选项：点击"添加选项"，画布上立即显示新选项
- [x] 2.4 测试删除选项：点击删除按钮，画布上立即移除选项
- [x] 2.5 测试空数据处理：清空所有选项，组件不崩溃
- [x] 2.6 运行 ESLint：`pnpm lint`，确保无代码规范问题
