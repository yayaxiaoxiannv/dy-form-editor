## 1. BusinessFileUpload 组件实现

- [x] 1.1 创建 `materials/BusinessFileUpload/` 目录
- [x] 1.2 创建 `materials/BusinessFileUpload/setting.ts` - 定义配置 schema（包含 multiple, accept, maxCount 配置）
- [x] 1.3 创建 `materials/BusinessFileUpload/index.tsx` - 实现组件、Behavior、Resource
- [x] 1.4 使用 Ant Design `Upload` 组件

## 2. BusinessTime 组件实现

- [x] 2.1 创建 `materials/BusinessTime/` 目录
- [x] 2.2 创建 `materials/BusinessTime/setting.ts` - 定义配置 schema（包含 format, allowClear 配置）
- [x] 2.3 创建 `materials/BusinessTime/index.tsx` - 实现组件、Behavior、Resource
- [x] 2.4 使用 Ant Design `TimePicker` 组件

## 3. BusinessCustom 组件实现

- [x] 3.1 创建 `materials/BusinessCustom/` 目录
- [x] 3.2 创建 `materials/BusinessCustom/setting.ts` - 定义配置 schema（包含 component, datasource, $datasource 配置）
- [x] 3.3 创建 `materials/BusinessCustom/index.tsx` - 实现组件、Behavior、Resource
- [x] 3.4 支持动态组件选择

## 4. 注册到设计器

- [x] 4.1 在 `builder.tsx` 中导入新组件
- [x] 4.2 将新组件添加到 `Designer` 的 `sources`
- [x] 4.3 将新组件添加到 `ComponentTreeWidget` 的 `components`

## 5. 预览支持

- [x] 5.1 在 `PreviewWidget.tsx` 中导入新组件
- [x] 5.2 将新组件添加到 `SchemaField` 的 `components`

## 6. DSL 转换验证

- [x] 6.1 确认 `schema2dsl.ts` 支持新组件类型的转换
- [x] 6.2 确认 `registry.ts` 中的映射关系正确
- [x] 6.3 运行 `pnpm run build:editor` 验证 TypeScript 编译
- [ ] 6.4 运行 `pnpm dev:editor` 测试组件功能
