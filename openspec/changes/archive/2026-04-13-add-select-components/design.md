## Context

项目已完成文本类表单组件（`DInput`、`DTextArea`、`DNumberInput`）的开发，建立了基于 Ant Design V4 的组件封装模式。`select.ts` mock 数据已定义，包含单选、多选、远程数据源、单选组等场景。现在需要延续相同的开发模式实现选项类组件。

**现状：**
- 已有组件：`DInput`、`DTextArea`、`DNumberInput`、`DFormBlock`
- 组件模式：基于 Ant Design V4 封装，通过 `FormTypeRender` 注册表映射 schema type 到组件
- Mock 数据：`select.ts` 已定义 `selectFormSchema`、`selectFormEvents`、`selectFormDataSources`
- 预览页面：`preview.index.tsx` 当前仅展示文本类表单
- 样式体系：已有 `desktop.less` 和 `mobile.less` 两套皮肤

**约束：**
- 必须使用 Ant Design V4.24.0（项目已锁定版本）
- 遵循现有组件的代码风格和接口设计
- 保持与 `form-type.d.ts` 中类型定义的一致性
- 支持远程数据源异步加载（通过 `$datasource` 字段）
- 移动端样式需遵循 shadcn/ui 风格，与现有 mobile.less 保持一致

## Goals / Non-Goals

**Goals:**
- 实现 `DSelect` 组件，支持单选/多选、搜索、本地/远程数据源
- 实现 `DRadio` 组件，支持单选组展示
- 实现 `DCheckbox` 组件，支持多选框组展示
- 实现移动端皮肤样式 `select.mobile.less`，支持 Select、Radio、Checkbox 组件的移动端适配
- 更新组件注册表和导出
- 更新预览页面展示选项类表单

**Non-Goals:**
- 不实现 `TTreeSelect` 树形选择组件（留待后续迭代）
- 不实现 `TTransfer` 穿梭框组件（留待后续迭代）
- 不实现 `TSwitch` 开关组件（留待后续迭代）
- 不修改现有的文本类组件代码
- 不修改 desktop.less 桌面端样式（使用 Ant Design 默认样式）

## Decisions

### 1. 组件接口设计

**决策：** 沿用 `DInput` 的接口模式，接收 `value`、`onChange`、`schema`、`eventContext`、`events` 五个 prop。

**理由：**
- 与现有组件保持一致的 API 风格
- `eventContext` 和 `events` 支持表单联动和自定义事件处理
- 符合 `FormTypeRender` 注册表的统一调用方式

### 2. 远程数据源处理

**决策：** 在 `DynamicForm` 顶层统一处理 `$datasource` 的异步请求，组件只接收 `datasource` 数据。

**理由：**
- 避免每个组件重复实现数据请求逻辑
- 便于统一处理加载状态和错误处理
- 符合现有 `text.ts` mock 中 `DataSourceFetchers` 的设计意图

### 3. 多选值处理

**决策：** `DSelect` 和 `DCheckbox` 的 `value` 类型为 `string[]`，`onChange` 接收 `string[]` 参数。

**理由：**
- 与 `form-type.d.ts` 中 `TSelect.value?: string | string[]` 定义一致
- 单选时 `mode='single'` 传递单个值，多选时传递数组
- 符合 Ant Design V4 Select 和 Checkbox 的行为

### 4. 组件文件组织

**决策：** 每个组件独立文件，位于 `packages/form-components/src/desktop/components/` 目录。

**理由：**
- 与现有 `DInput.tsx`、`DTextArea.tsx` 等组件保持一致
- 便于代码维护和复用
- 清晰的模块边界

### 5. 移动端皮肤样式组织

**决策：** 创建独立的 `select.mobile.less` 文件，然后在 `mobile.less` 中通过 `@import` 混入。

**理由：**
- 保持样式文件的模块化和可维护性
- 与现有 mobile.less 的作用域 `.mobile_dy_form` 保持一致
- 遵循 shadcn/ui 风格，使用简洁现代的设计语言
- 便于后续扩展其他组件的移动端皮肤

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Ant Design V4 与 V5 API 差异 | 严格遵循 V4 文档，使用 `import { Select } from 'antd'` 标准导入 |
| 远程数据源加载状态未处理 | 当前迭代先实现基本功能，加载状态留待后续优化 |
| 多选组件的值类型转换 | 在组件内部明确处理 `single` 模式下数组转单值的逻辑 |
| 预览页面样式冲突 | 使用 `@dy-form/components/src/styles/desktop.less` 统一样式 |
