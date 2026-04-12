## ADDED Requirements

### Requirement: 组件注册表管理
系统 SHALL 维护一个组件类型到 React 组件的映射注册表，支持根据 schema 的 type 字段查找对应的渲染组件。

#### Scenario: 查找已注册的组件
- **WHEN** 渲染器遇到 `type: 'text'` 的 schema
- **THEN** 系统 SHALL 从注册表中返回 `DInput` 组件

#### Scenario: 处理未注册的组件类型
- **WHEN** 渲染器遇到未在注册表中定义的 type
- **THEN** 系统 SHALL 输出警告日志并跳过该节点的渲染

### Requirement: 递归渲染引擎
系统 SHALL 实现一个递归渲染器 `DynamicForm`，能够解析 schema 数组并渲染完整的表单结构。

#### Scenario: 渲染扁平 schema
- **WHEN** schema 为 `[{ type: 'text', name: 'username' }, { type: 'text', name: 'email' }]`
- **THEN** 系统 SHALL 依次渲染两个文本输入框

#### Scenario: 渲染嵌套 schema（FormBlock）
- **WHEN** schema 包含 `type: 'formBlock'` 且带有 children 数组
- **THEN** 系统 SHALL 递归渲染 children 中的子节点，并保持视觉上的区块分组

#### Scenario: 处理隐藏字段
- **WHEN** schema 节点的 `hidden: true`
- **THEN** 系统 SHALL 跳过该节点的 DOM 渲染，但保留其在表单状态中的值

### Requirement: 表单状态管理
系统 SHALL 使用 Ant Design Form 的 `useForm` Hook 管理表单状态，支持 initialValues 和表单验证。

#### Scenario: 初始化表单值
- **WHEN** `DynamicForm` 接收到 `defaultValues: { username: 'test' }`
- **THEN** 系统 SHALL 将 username 字段的初始值设置为 'test'

#### Scenario: 执行表单验证
- **WHEN** 用户提交表单且 schema 定义了 `rules: [{ required: true, message: '必填' }]`
- **THEN** 系统 SHALL 阻止提交并显示错误消息

### Requirement: 事件联动系统
系统 SHALL 支持通过 `$change` 事件名触发跨字段联动，提供 `getValue` 和 `setValue` 工具方法。

#### Scenario: 触发联动事件
- **WHEN** 用户修改带有 `$change: 'updateTotal'` 的字段
- **THEN** 系统 SHALL 调用 `events.updateTotal` 函数并传入新值和上下文

#### Scenario: 读取其他字段的值
- **WHEN** 联动函数调用 `ctx.getValue('price')`
- **THEN** 系统 SHALL 返回 price 字段的当前值（支持深层路径如 'order.price'）

#### Scenario: 修改其他字段的值
- **WHEN** 联动函数调用 `ctx.setValue('total', 100)`
- **THEN** 系统 SHALL 更新 total 字段的值并触发重新渲染

### Requirement: 布局系统
系统 SHALL 支持 `span` 和 `layout` 属性控制表单布局，适配 Ant Design 的栅格系统。

#### Scenario: 水平布局
- **WHEN** schema 设置 `layout: 'horizontal'`
- **THEN** 系统 SHALL 将 label 和输入框并排显示

#### Scenario: 垂直布局
- **WHEN** schema 设置 `layout: 'vertical'` 或组件类型属于强制垂直类型
- **THEN** 系统 SHALL 将 label 显示在输入框上方

#### Scenario: 响应式宽度
- **WHEN** schema 设置 `span: 12`（在 24 栅格系统中）
- **THEN** 系统 SHALL 占用 50% 的容器宽度
