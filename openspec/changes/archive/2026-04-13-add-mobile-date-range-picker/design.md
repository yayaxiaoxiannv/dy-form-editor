## Context

项目已完成日期类组件（DDatePicker、DDateRangePicker）的开发，并在桌面端和移动端预览页面使用。在移动端使用 DDateRangePicker 时，Ant Design V4 的 RangePicker 会同时打开两个日历选择器，导致布局超出屏幕范围，影响用户体验。需要创建移动端专用的日期范围选择器组件。

**现状：**
- 已有组件：DDatePicker、DDateRangePicker（桌面端）
- 移动端复用桌面端组件
- Mock 数据：`date.ts` 已定义日期范围选择场景
- 问题：移动端同时打开两个日历会超出屏幕

**约束：**
- 必须使用 Ant Design V4.24.0
- 保持与现有组件相同的 API 接口
- 对上层表单保持受控组件行为
- 开始日期和结束日期分开选择，一次只打开一个日历

## Goals / Non-Goals

**Goals:**
- 实现 `DMobileDateRangePicker` 组件，开始和结束日期分开选择
- 一次只打开一个日历选择器，避免布局超出
- 创建 `mobileRegistry.ts`，支持移动端专用组件注入
- 更新移动端 DynamicForm 使用 mobileRegistry
- 更新移动端预览页面验证效果

**Non-Goals:**
- 不修改桌面端 DDateRangePicker 组件
- 不修改现有的日期类 mock 数据
- 不修改桌面端预览页面

## Decisions

### 1. 组件状态管理

**决策：** 使用内部状态管理当前正在编辑的字段（开始日期或结束日期），通过受控模式与父组件同步。

**理由：**
- 对上层表单保持受控组件行为，便于表单统一管理
- 内部状态只用于控制当前打开哪个日历，不影响表单值
- 符合 Ant Design 受控组件的设计模式

### 2. 组件 API 设计

**决策：** 保持与 DDateRangePicker 相同的 props 接口，value 为 `{ [start]: string, [end]: string }` 格式。

**理由：**
- 便于在 mobileRegistry 中无缝替换桌面端组件
- 上层表单无需修改即可使用
- 符合现有的 form-type 类型定义

### 3. 移动端注册表机制

**决策：** 创建独立的 `mobileRegistry.ts`，移动端 DynamicForm 使用 mobileRegistry 而非 desktop registry。

**理由：**
- 清晰的组件边界，桌面端和移动端各自维护
- 便于未来扩展其他移动端专用组件
- 不影响桌面端代码

### 4. UI 交互设计

**决策：** 使用两个独立的 DatePicker 输入框，分别显示开始日期和结束日期，每个输入框有自己的清除按钮。

**理由：**
- 移动端友好的交互方式
- 避免同时打开两个日历
- 用户可以单独清除开始或结束日期

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 开始日期晚于结束日期 | 在组件内部添加校验，自动调整或提示用户 |
| 移动端样式适配 | 使用移动端样式确保输入框宽度适中 |
| 与桌面端行为不一致 | 在文档中明确说明移动端专用组件的行为差异 |
| mobileRegistry 维护成本 | 仅注册需要特殊处理的组件，其他组件复用 desktop 组件 |
