## Context

当前 `DynamicForm` 和 `MobileDynamicForm` 组件通过注册表模式渲染表单组件。当 schema 中包含 `type: 'custom'` 的自定义组件时，由于注册表中没有对应的渲染器，会输出警告并跳过渲染。这种设计虽然安全，但缺乏灵活性，无法支持业务特定的自定义组件。

**当前状态**:
- `FormTypeRender` 注册表包含所有标准组件类型
- `custom` 类型没有注册，会被跳过
- 用户无法传入自定义组件的实现

**约束条件**:
- 保持向后兼容，不影响现有用户
- 自定义组件未传入时静默跳过，不报错
- 支持桌面端和移动端两种渲染模式

## Goals / Non-Goals

**Goals:**
- 扩展 `DynamicForm` 和 `MobileDynamicForm` 的 Props，支持传入 `customComponents` 对象
- 修改渲染逻辑，当遇到 `type: 'custom'` 时从 `customComponents` 中查找并渲染
- 未找到组件时静默跳过，不输出警告
- 在预览页面中演示自定义组件的使用方式

**Non-Goals:**
- 不修改 `TCustomComponent` 类型定义
- 不改变标准组件的渲染逻辑
- 不提供内置的自定义组件实现

## Decisions

### 1. Props 扩展方式

**决策**: 在 `DynamicFormProps` 接口中添加可选的 `customComponents` 属性。

**理由**:
- 可选属性保证向后兼容
- 对象映射方式简单直观，易于使用
- 类型安全，支持 TypeScript 智能提示

**替代方案考虑**:
- 方案 A: 使用 React Context 传递自定义组件 → 增加复杂度，且需要额外的 Provider 包裹
- 方案 B: 在全局注册表中注册 → 不够灵活，每次渲染可能需要不同的组件

最终选择 Props 方式，因为它最简单且符合 React 的组件设计模式。

### 2. 组件查找逻辑

**决策**: 当 `node.type === 'custom'` 时，使用 `node.component` 作为 key 在 `customComponents` 中查找。

**理由**:
- `component` 字段是 `TCustomComponent` 的必填字段，语义清晰
- 查找逻辑简单高效（O(1) 时间复杂度）
- 与现有的 `FormTypeRender[node.type]` 查找模式一致

### 3. 错误处理策略

**决策**: 未找到组件时静默跳过，不输出警告或错误。

**理由**:
- 用户可能有意不传入某些组件（条件渲染场景）
- 避免控制台输出过多噪音
- 符合用户期望：没传入就不渲染，传入了才渲染

### 4. 自定义组件 Props 传递

**决策**: 将 schema 中的完整节点对象作为 `schema` prop 传递给自定义组件。

**理由**:
- 自定义组件可以访问所有配置信息
- 与标准组件的 Props 传递方式一致
- 支持组件内部使用 `datasource`、`$datasource` 等字段

## Risks / Trade-offs

- **[Risk]** 用户传入的自定义组件可能不兼容标准 Props → **Mitigation**: 在文档中说明自定义组件应遵循的 Props 接口
- **[Risk]** 组件名称拼写错误导致不渲染且无提示 → **Mitigation**: 这是预期行为，用户应自行确保名称匹配
- **[Trade-off]** 失去全局错误提示能力，但换取更灵活的渲染控制

## Open Questions

- 是否需要为自定义组件提供标准化的 Props 接口？（可选优化）
- 是否支持自定义组件访问 form 上下文？（当前通过 eventContext 传递）
