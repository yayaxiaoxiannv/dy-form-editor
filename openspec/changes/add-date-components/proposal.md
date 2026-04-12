## Why

延续选项类组件的开发模式，为 `form-components` 包实现日期类表单组件（DatePicker、DatePicker.RangePicker），完善动态表单编辑器的组件体系，支持日期和日期范围选择场景。

## What Changes

- 新增 `DDatePicker` 组件：支持日期选择（date/week/month/year 模式）
- 新增 `DDateRangePicker` 组件：支持日期范围选择
- 更新组件注册表 `registry.ts`：注册新增的日期类组件
- 更新 `desktop` 和 `mobile` 预览页面：添加日期类表单预览入口和演示

## Capabilities

### New Capabilities

- `date-picker-component`: 日期选择组件，支持 date/week/month/year 多种选择模式
- `date-range-picker-component`: 日期范围选择组件，支持开始和结束日期选择
- `preview-update`: 预览页面支持日期类表单演示

### Modified Capabilities

- 无

## Impact

- **新增文件**: 
  - `packages/form-components/src/desktop/components/DDatePicker.tsx`
  - `packages/form-components/src/desktop/components/DDateRangePicker.tsx`
- **修改文件**:
  - `packages/form-components/src/desktop/registry.ts` - 新增组件注册
  - `packages/form-components/src/desktop/index.ts` - 导出新增组件
  - `packages/form-components/src/mobile/registry.ts` - 新增组件注册
  - `packages/form-components/src/mobile/index.ts` - 导出新增组件
  - `packages/form-preview/src/routes/preview.index.tsx` - 更新桌面端预览页面
  - `packages/form-preview/src/routes/mobile.index.tsx` - 更新移动端预览页面
- **依赖**: Ant Design V4 DatePicker 组件
- **Mock 数据**: 已存在 `packages/form-components/src/mock/date.ts`
