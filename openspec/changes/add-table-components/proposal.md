## Why

实现表格类型的表单组件，支持可编辑的行数据和动态增删功能。桌面端使用表格布局展示数据，移动端使用卡片布局（参考 DTable.tsx 的实现），提供更好的移动端用户体验。

## What Changes

- 新增 `DTable` 组件（桌面端）：使用 Ant Design Table 展示可编辑表格
- 新增 `DMobileTable` 组件（移动端）：使用卡片布局展示可编辑子表单
- 更新组件注册表：桌面端和移动端分别注册对应的表格组件
- 更新预览页面：添加表格类表单预览入口和演示

## Capabilities

### New Capabilities

- `table-component`: 桌面端表格组件，支持可编辑列、动态增删行、远程数据源
- `mobile-table-component`: 移动端卡片式表格组件，参考 DTable.tsx 的实现
- `preview-update`: 预览页面支持表格类表单演示

### Modified Capabilities

- 无

## Impact

- **新增文件**: 
  - `packages/form-components/src/desktop/components/DTable.tsx`
  - `packages/form-components/src/mobile/components/DMobileTable.tsx`
- **修改文件**:
  - `packages/form-components/src/desktop/registry.ts` - 新增 DTable 组件注册
  - `packages/form-components/src/desktop/index.ts` - 导出 DTable 组件
  - `packages/form-components/src/mobile/mobileRegistry.ts` - 新增 DMobileTable 组件注册
  - `packages/form-components/src/mobile/index.ts` - 导出 DMobileTable 组件
  - `packages/form-preview/src/routes/preview.index.tsx` - 更新桌面端预览页面
  - `packages/form-preview/src/routes/mobile.index.tsx` - 更新移动端预览页面
- **依赖**: Ant Design V4 Table 组件
- **Mock 数据**: 已存在 `packages/form-components/src/mock/table.ts`
