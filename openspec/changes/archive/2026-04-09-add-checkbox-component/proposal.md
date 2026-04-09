## Why

在 BusinessSelect、BusinessRadio、BusinessDate 等组件完成后，项目需要继续实现复选框组件。复选框的核心特性是**多选提交**和**全选/半选状态管理**。本变更基于 `optionSchema` 派生 `checkboxSchema`，实现一个状态聚合器组件，在用户点击"全选"时自动将所有选项值打包提交给引擎。

## What Changes

- **扩展** `src/materials/schemaFactory.ts`：基于 `optionSchema` 派生 `checkboxSchema`，剔除 `mode` 属性，添加 `useCheckAll` 开关
- **新增** `src/materials/BusinessCheckbox/index.tsx`：复选框组件，实现全选/半选状态计算和批量提交逻辑
- **修改** `src/routes/builder.tsx`：注册 BusinessCheckbox 组件到"选择组件"分组

## Capabilities

### New Capabilities
- `checkbox-schema`: 复选框专属 Schema 定义，基于 optionSchema 派生，添加 useCheckAll 配置
- `business-checkbox`: 复选框业务组件，支持多选提交、全选/半选状态管理

### Modified Capabilities
<!-- 无现有能力修改 -->

## Impact

- **代码影响**：新增 BusinessCheckbox 组件，扩展 schemaFactory
- **架构影响**：引入状态聚合器模式，全选逻辑在组件内部消化，引擎只需接收最终的字符串数组
- **数据协议**：`value` 为 `string[]` 数组格式（如 `["1", "2", "3"]`），与 Ant Design Checkbox.Group 一致
- **用户体验**：支持配置"启用全选"开关，控制是否显示全选按钮
