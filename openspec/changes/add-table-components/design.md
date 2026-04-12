## Context

项目已完成文本类、选项类、日期类表单组件的开发，并建立了移动端专用组件机制（如 DMobileDateRangePicker）。`table.ts` mock 数据已定义，包含可编辑表格、动态增删行、远程数据源等场景。参考 bak 目录中的 DTable.tsx 实现，需要创建桌面端和移动端两个版本的表格组件。

**现状：**
- 已有组件：DInput、DSelect、DDatePicker、DDateRangePicker、DMobileDateRangePicker 等
- 移动端注册表机制：mobileRegistry.ts 支持移动端专用组件
- Mock 数据：`table.ts` 已定义 `tableFormSchema`、`tableFormEvents`、`tableFormDataSources`
- 参考实现：`bak/form-components/DTable.tsx` 提供了卡片式移动端表格的实现

**约束：**
- 桌面端使用 Ant Design V4 Table 组件
- 移动端参考 DTable.tsx 的卡片布局实现
- 支持可编辑列、动态增删行、远程数据源
- 保持与现有组件相同的 API 接口

## Goals / Non-Goals

**Goals:**
- 实现 `DTable` 组件（桌面端），使用 Ant Design Table 展示可编辑表格
- 实现 `DMobileTable` 组件（移动端），使用卡片布局展示可编辑子表单
- 更新桌面端和移动端注册表
- 更新桌面端和移动端预览页面

**Non-Goals:**
- 不修改现有的表格类 mock 数据
- 不修改其他已实现的组件
- 不支持服务端分页和排序（留待后续迭代）

## Decisions

### 1. 桌面端组件设计

**决策：** 使用 Ant Design V4 Table 组件，通过 `render` 函数实现可编辑单元格。

**理由：**
- Ant Design Table 提供完善的表格功能（排序、分页、固定列等）
- 通过 render 函数可以灵活嵌入各种表单组件
- 符合桌面端用户的表格操作习惯

### 2. 移动端组件设计

**决策：** 参考 DTable.tsx 的卡片布局实现，每行数据一个卡片，支持增删操作。

**理由：**
- 移动端屏幕空间有限，表格展示效果差
- 卡片布局更符合移动端用户的操作习惯
- DTable.tsx 已有成熟的实现可参考

### 3. 数据模型

**决策：** value 类型为 `Record<string, any>[]`，每行是一个对象，key 为列名。

**理由：**
- 与 mock 数据中的默认值格式一致
- 便于表单统一管理和序列化
- 符合 Ant Design Table 的数据要求

### 4. 列配置复用

**决策：** 列配置复用现有的表单组件类型（text、select、date 等），通过 `column.type` 指定。

**理由：**
- 最大化复用现有组件
- 减少新组件的开发成本
- 保持 API 一致性

### 5. 远程数据源支持

**决策：** 列配置支持 `$datasource` 属性，通过 DynamicForm 的 `dataSources` prop 传递 fetcher。

**理由：**
- 与现有组件的远程数据源机制一致
- 便于统一处理远程数据加载
- 符合现有的 API 设计模式

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| Ant Design Table 编辑模式复杂 | 使用受控组件模式，简化状态管理 |
| 移动端卡片布局性能 | 限制单次渲染的行数，支持虚拟滚动（后续优化） |
| 表格列数过多时移动端展示 | 移动端卡片采用垂直布局，支持滑动查看 |
| 远程数据源加载状态 | 在单元格中显示 loading 状态 |
