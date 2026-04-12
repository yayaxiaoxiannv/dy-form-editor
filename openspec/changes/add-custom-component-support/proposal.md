## Why

当前 `DynamicForm` 和 `MobileDynamicForm` 组件不支持渲染 `custom` 类型的自定义组件。当 schema 中包含 `type: 'custom'` 的组件时，由于注册表中没有对应的渲染器，会导致警告并跳过渲染。用户需要一种灵活的机制来传入自定义组件的实现，以便在运行时动态渲染业务特定的组件。

## What Changes

- **扩展 `DynamicForm` 和 `MobileDynamicForm` 的 Props**
  - 新增 `customComponents` 属性，类型为 `{ [componentName: string]: React.ComponentType<any> }`
  - 允许用户传入自定义组件的实现
- **修改渲染逻辑**
  - 当遇到 `type: 'custom'` 的组件时，从 `customComponents` 对象中查找对应组件
  - 使用 `component` 字段作为组件名称进行查找
  - 如果未找到对应组件，跳过渲染且不报错（静默处理）
- **在预览页面中演示自定义组件的使用**
  - 添加示例展示如何传入和使用自定义组件

## Capabilities

### New Capabilities

- `custom-component-render`: 支持通过 props 传入自定义组件实现，`DynamicForm` 和 `MobileDynamicForm` 根据 schema 中的 `component` 字段动态渲染

### Modified Capabilities

- N/A

## Impact

- **受影响文件**:
  - `packages/form-components/src/desktop/DynamicForm.tsx` - 扩展 Props 和渲染逻辑
  - `packages/form-components/src/mobile/DynamicForm.tsx` - 扩展 Props 和渲染逻辑
  - `packages/form-components/src/form-type.d.ts` - 可能需要扩展类型定义
- **依赖**: 无新增依赖
- **功能**: 支持动态传入自定义组件，提升表单系统的灵活性
- **兼容性**: 向后兼容，`customComponents` 为可选属性
