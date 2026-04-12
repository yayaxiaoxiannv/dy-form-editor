## Why

在移动端使用 `DDateRangePicker` 组件时，同时打开两个日历选择器会导致布局超出屏幕范围，影响用户体验。需要创建移动端专用的日期范围选择器组件，一次只打开一个日历，确保移动端良好的交互体验。

## What Changes

- 新增 `DMobileDateRangePicker` 组件：移动端专用日期范围选择器，一次只打开一个日历
- 新增 `mobileRegistry.ts`：移动端独立的组件注册表，使用移动端专用组件
- 更新 `mobile/DynamicForm.tsx`：使用 `mobileRegistry` 替代桌面端注册表
- 更新 `mobile` 预览页面：验证移动端日期范围选择器效果

## Capabilities

### New Capabilities

- `mobile-date-range-picker`: 移动端专用日期范围选择器，开始和结束日期分开选择，一次只打开一个日历
- `mobile-registry-injection`: 移动端独立组件注册表注入机制，支持特定组件的移动端替代实现

### Modified Capabilities

- 无

## Impact

- **新增文件**: 
  - `packages/form-components/src/mobile/components/DMobileDateRangePicker.tsx`
  - `packages/form-components/src/mobile/mobileRegistry.ts`
- **修改文件**:
  - `packages/form-components/src/mobile/DynamicForm.tsx` - 使用 mobileRegistry 替代 desktop registry
  - `packages/form-preview/src/routes/mobile.index.tsx` - 验证移动端组件效果
- **依赖**: Ant Design V4 DatePicker 组件
- **Mock 数据**: 复用已有的 `packages/form-components/src/mock/date.ts`
