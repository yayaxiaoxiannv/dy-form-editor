## Why

延续文本输入组件的开发模式，为 `form-components` 包实现选项类表单组件（Select、Radio、Checkbox 等），完善动态表单编辑器的组件体系，支持更丰富的表单交互场景。

## What Changes

- 新增 `DSelect` 组件：支持单选/多选、本地数据源/远程数据源、搜索功能
- 新增 `DRadio` 组件：支持单选组展示
- 新增 `DCheckbox` 组件：支持多选框组展示
- 新增移动端皮肤样式 `select.mobile.less`
- 更新组件注册表 `registry.ts`：注册新增的选项类组件
- 更新 `preview` 页面：添加选项类表单预览入口和演示

## Capabilities

### New Capabilities

- `select-component`: 下拉选择组件，支持单选/多选、搜索、本地/远程数据源
- `radio-component`: 单选组组件，支持互斥选项展示
- `checkbox-component`: 多选框组件，支持多选和全选功能
- `mobile-skin`: 移动端皮肤样式，支持 Select、Radio、Checkbox 组件的移动端适配
- `preview-update`: 预览页面支持选项类表单演示

### Modified Capabilities

- 无

## Impact

- **新增文件**: 
  - `packages/form-components/src/desktop/components/DSelect.tsx`
  - `packages/form-components/src/desktop/components/DRadio.tsx`
  - `packages/form-components/src/desktop/components/DCheckbox.tsx`
  - `packages/form-components/src/styles/select.mobile.less`
- **修改文件**:
  - `packages/form-components/src/desktop/registry.ts` - 新增组件注册
  - `packages/form-components/src/desktop/index.ts` - 导出新增组件
  - `packages/form-components/src/mobile/registry.ts` - 新增移动端组件注册
  - `packages/form-components/src/mobile/index.ts` - 导出移动端组件
  - `packages/form-components/src/styles/mobile.less` - 混入 select.mobile.less
  - `packages/form-preview/src/routes/preview.index.tsx` - 更新预览页面
- **依赖**: Ant Design V4 Select、Radio、Checkbox 组件
- **Mock 数据**: 已存在 `packages/form-components/src/mock/select.ts`
