## Why

在 BusinessInput、BusinessSelect、BusinessRadio 完成后，项目需要继续实现日期类组件。日期类组件的核心挑战是**数据类型的阻抗失配**：协议层（Schema & 数据库）使用字符串序列化，而 Ant Design v4 的 DatePicker 组件依赖 `moment` 对象。本变更通过在物料内部消化这种转换，提供透明的日期组件。

## What Changes

- **安装依赖**：添加 `antd` 和 `moment` 作为直接依赖
- **扩展** `src/materials/schemaFactory.ts`：添加 `dateElementSchema`，定义日期类组件共享的配置（picker、format 等）
- **新增** `src/materials/BusinessDate/index.tsx`：单日期组件，实现 `string <-> moment` 双向转换
- **新增** `src/materials/BusinessDateRange/index.tsx`：日期范围组件，实现 `[string, string] <-> [moment, moment]` 双向转换
- **修改** `src/routes/builder.tsx`：注册 BusinessDate 和 BusinessDateRange 组件

## Capabilities

### New Capabilities
- `date-schema`: 日期类组件共享的 Schema 定义，包含 picker、format、$change 等配置
- `business-date`: 单日期业务组件，支持日期/月份/周/年份选择，实现阻抗失配转换
- `business-date-range`: 日期范围业务组件，支持范围选择，实现数组形式的阻抗失配转换

### Modified Capabilities
<!-- 无现有能力修改 -->

## Impact

- **依赖影响**：新增 `antd` 和 `moment` 作为直接依赖
- **代码影响**：新增 BusinessDate、BusinessDateRange 组件，扩展 schemaFactory
- **架构影响**：建立阻抗失配转换模式，为后续时间选择器、时间范围选择器提供参考
- **数据协议**：
  - BusinessDate: `value` 为 `string` 格式（如 `"2025-01-15"`）
  - BusinessDateRange: `value` 为 `[string, string]` 数组格式（如 `["2025-01-01", "2025-01-31"]`）
