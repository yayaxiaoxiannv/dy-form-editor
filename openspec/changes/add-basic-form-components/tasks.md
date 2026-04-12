## 1. BusinessNumberInput 组件实现

- [x] 1.1 创建 `materials/BusinessNumberInput/` 目录
- [x] 1.2 创建 `materials/BusinessNumberInput/setting.ts` - 定义配置 schema（包含 min/max 配置）
- [x] 1.3 创建 `materials/BusinessNumberInput/index.tsx` - 实现组件、Behavior、Resource
- [x] 1.4 参考 `BusinessInput` 的实现模式，使用 `InputNumber` 组件

## 2. BusinessTextArea 组件实现

- [x] 2.1 创建 `materials/BusinessTextArea/` 目录
- [x] 2.2 创建 `materials/BusinessTextArea/setting.ts` - 定义配置 schema（包含 rows 配置）
- [x] 2.3 创建 `materials/BusinessTextArea/index.tsx` - 实现组件、Behavior、Resource
- [x] 2.4 参考 `BusinessInput` 的实现模式，使用 `Input.TextArea` 组件

## 3. BusinessSwitch 组件实现

- [x] 3.1 创建 `materials/BusinessSwitch/` 目录
- [x] 3.2 创建 `materials/BusinessSwitch/setting.ts` - 定义配置 schema
- [x] 3.3 创建 `materials/BusinessSwitch/index.tsx` - 实现组件、Behavior、Resource
- [x] 3.4 使用 Ant Design `Switch` 组件

## 4. 注册到设计器

- [x] 4.1 在 `builder.tsx` 中导入新组件
- [x] 4.2 将新组件添加到 `Designer` 的 `sources`
- [x] 4.3 将新组件添加到 `Space` 的 `children`

## 5. 预览支持

- [x] 5.1 在 `PreviewWidget.tsx` 中导入新组件
- [x] 5.2 将新组件添加到 `componentMap`

## 6. DSL 转换验证

- [x] 6.1 确认 `schema2dsl.ts` 支持新组件类型的转换
- [x] 6.2 运行 `pnpm run build:editor` 验证 TypeScript 编译
- [ ] 6.3 运行 `pnpm dev:editor` 测试组件功能
