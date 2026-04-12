## 1. 分析类型定义与配置差异

- [x] 1.1 读取 `TCustomComponent` 类型定义，列出所有字段
- [x] 1.2 读取当前 `customSchema` 配置，对比缺失的字段
- [x] 1.3 确定需要添加的字段列表

## 2. 修改 customSchema 配置

- [x] 2.1 在 `customSchema` 中添加"高级设置"分组
- [x] 2.2 添加 `$change` 字段配置
- [x] 2.3 添加 `$valid` 字段配置
- [x] 2.4 为新增字段添加清晰的 description 说明

## 3. 验证和测试

- [x] 3.1 在编辑器中打开自定义组件的属性面板
- [x] 3.2 验证"高级设置"分组正常显示
- [x] 3.3 验证 `$change` 和 `$valid` 字段可以正常配置
- [x] 3.4 运行 TypeScript 类型检查确保无编译错误
- [x] 3.5 运行 ESLint 检查确保代码规范
