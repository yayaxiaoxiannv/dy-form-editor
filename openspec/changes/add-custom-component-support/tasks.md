## 1. 扩展桌面端 DynamicForm

- [x] 1.1 在 `DynamicFormProps` 接口中添加 `customComponents` 属性
- [x] 1.2 修改 `renderNode` 函数，处理 `type: 'custom'` 的情况
- [x] 1.3 当找到自定义组件时，传递正确的 props 进行渲染
- [x] 1.4 未找到组件时静默跳过，不输出警告

## 2. 扩展移动端 MobileDynamicForm

- [x] 2.1 在 `DynamicFormProps` 接口中添加 `customComponents` 属性
- [x] 2.2 修改 `renderNode` 函数，处理 `type: 'custom'` 的情况
- [x] 2.3 当找到自定义组件时，传递正确的 props 进行渲染
- [x] 2.4 未找到组件时静默跳过，不输出警告

## 3. 类型定义和导出

- [x] 3.1 确保 `TCustomComponent` 类型定义完整
- [x] 3.2 在 `form-type.d.ts` 中添加 `CustomComponents` 类型定义（如需要）
- [x] 3.3 确保类型导出正确

## 4. 预览页面演示

- [x] 4.1 在 `form-preview` 的 preview 页面添加自定义组件示例
- [x] 4.2 创建一个简单的自定义组件用于演示
- [x] 4.3 演示如何传入 `customComponents` 对象
- [x] 4.4 在 mobile 页面添加相同的演示

## 5. 验证和测试

- [x] 5.1 验证自定义组件正确接收 props
- [x] 5.2 验证未传入的组件被静默跳过
- [x] 5.3 验证桌面端和移动端渲染一致
- [x] 5.4 运行 TypeScript 类型检查确保无编译错误
- [x] 5.5 运行 ESLint 检查确保代码规范
