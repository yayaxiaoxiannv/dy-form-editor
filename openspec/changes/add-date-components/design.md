## Context

项目已完成文本类组件和选项类组件（Select、Radio、Checkbox）的开发，建立了基于 Ant Design V4 的组件封装模式。`date.ts` mock 数据已定义，包含日期选择（date/week/month/year）和日期范围选择场景。现在需要延续相同的开发模式实现日期类组件。

**现状：**
- 已有组件：DInput、DTextArea、DNumberInput、DSelect、DRadio、DCheckbox、DFormBlock
- 组件模式：基于 Ant Design V4 封装，通过 `FormTypeRender` 注册表映射 schema type 到组件
- Mock 数据：`date.ts` 已定义 `dateFormSchema`、`dateFormEvents`、`dateFormDataSources`
- 预览页面：已有桌面端和移动端两个预览页面

**约束：**
- 必须使用 Ant Design V4.24.0（项目已锁定版本）
- 遵循现有组件的代码风格和接口设计
- 保持与 `form-type.d.ts` 中类型定义的一致性
- 支持多种 picker 模式：date、week、month、year
- 支持日期范围选择（dateRange 类型）

## Goals / Non-Goals

**Goals:**
- 实现 `DDatePicker` 组件，支持 date/week/month/year 多种选择模式
- 实现 `DDateRangePicker` 组件，支持日期范围选择
- 更新组件注册表和导出（desktop 和 mobile）
- 更新桌面端和移动端预览页面展示日期类表单

**Non-Goals:**
- 不实现时间选择组件（TimePicker），留待后续迭代
- 不修改现有的日期类 mock 数据
- 不修改现有的文本类和选项类组件代码

## Decisions

### 1. 组件接口设计

**决策：** 沿用现有组件的接口模式，接收 `value`、`onChange`、`schema`、`eventContext`、`events` 五个 prop。

**理由：**
- 与现有组件保持一致的 API 风格
- `eventContext` 和 `events` 支持表单联动和自定义事件处理
- 符合 `FormTypeRender` 注册表的统一调用方式

### 2. 日期格式化

**决策：** 使用 Ant Design V4 DatePicker 的 `format` 属性，默认为 `YYYY-MM-DD`。

**理由：**
- Ant Design V4 内置支持多种日期格式
- 用户可以通过 schema 的 `format` 字段自定义格式
- 支持 picker 类型自动适配格式（如 week 显示为 YYYY-woW）

### 3. 日期范围值处理

**决策：** `DDateRangePicker` 的 `value` 类型为 `[string, string]` 数组，分别表示开始和结束日期。

**理由：**
- 与 Ant Design V4 RangePicker 的值类型一致
- 符合 `form-type.d.ts` 中 `TDateRange` 的定义
- 便于表单值的序列化和反序列化

### 4. 组件文件组织

**决策：** 每个组件独立文件，位于 `packages/form-components/src/desktop/components/` 目录，移动端复用桌面端组件。

**理由：**
- 与现有组件代码组织保持一致
- 便于代码维护和复用
- 清晰的模块边界

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Ant Design V4 DatePicker 与 V5 API 差异 | 严格遵循 V4 文档，使用标准导入 |
| 日期范围组件的值类型处理 | 在组件内部明确处理数组类型 |
| 不同 picker 模式的格式显示 | 使用 Ant Design 内置格式化逻辑 |
| 移动端日期选择体验 | 使用移动端样式优化点击区域和布局 |
