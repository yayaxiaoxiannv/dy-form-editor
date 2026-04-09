## Context

日期类组件的核心挑战是**数据类型的阻抗失配**（Impedance Mismatch）：

| 层级 | 数据形态 | 说明 |
|------|----------|------|
| 协议层（Schema & 数据库） | `string` / `[string, string]` | 序列化后的字符串格式 |
| 渲染层（Ant Design v4） | `moment` / `[moment, moment]` | Antd DatePicker 强依赖 moment 对象 |

如果直接将引擎维护的字符串状态绑定到组件的 `value` 属性，会导致组件渲染崩溃。因此，自定义物料必须作为受控的拦截器，在接收引擎数据时进行反序列化，在触发 `onChange` 时进行序列化。

## Goals / Non-Goals

**Goals:**
- 安装 `antd` 和 `moment` 作为直接依赖
- 扩展 schemaFactory，添加 `dateElementSchema` 定义
- 实现 BusinessDate 组件（单日期选择）
- 实现 BusinessDateRange 组件（日期范围选择）
- 在两个组件中实现完整的阻抗失配转换
- 在 builder.tsx 中注册新组件

**Non-Goals:**
- 不涉及时间选择器（TimePicker）的实现（留待后续变更）
- 不修改 Designable 核心引擎的状态管理
- 不支持自定义日期格式解析（使用 moment 默认行为）

## Decisions

### Decision 1: 依赖策略

**选择**：安装 `antd` 和 `moment` 作为直接依赖

**理由**：
- `@designable/formily-antd` 和 `@formily/antd` 是间接依赖，不保证导出 DatePicker
- Ant Design v4 内部使用 `moment`，但需要显式安装才能在业务代码中导入
- 直接依赖确保版本控制和类型推导

**替代方案**：
- 方案 A：使用 `@formily/antd` 导出的 DatePicker
  - 缺点：Formily 的 DatePicker 可能封装了额外逻辑，增加复杂度
- 方案 B：使用 `dayjs`（Ant Design v5 的默认选择）
  - 缺点：Ant Design v4 使用 `moment`，混用会导致兼容性问题

### Decision 2: 数据转换策略

**选择**：在组件内部实现双向转换拦截层

**BusinessDate 转换流程**：
```
引擎 → value: string → moment(value, format) → DatePicker
DatePicker → onChange(date, dateString) → onChange(dateString) → 引擎
```

**BusinessDateRange 转换流程**：
```
引擎 → value: [string, string] → [moment, moment] → RangePicker
RangePicker → onChange(dates, dateStrings) → onChange(dateStrings) → 引擎
```

**理由**：
- 组件作为纯函数，输入输出都是字符串，便于引擎管理状态
- 转换逻辑封装在组件内部，对外透明
- 符合受控组件模式

### Decision 3: dateElementSchema 设计

**选择**：基于 `formElementSchema` 继承，添加日期特有配置

```typescript
export const dateElementSchema = {
  ...formElementSchema, // 继承基础属性
  picker: { ... },      // 选择器类型（date/month/week/year）
  format: { ... },      // 格式化字符串
  $change: { ... },     // 事件标识
};
```

**剔除的属性**：
- `allowClear`：保留，因为 DatePicker 支持
- `placeholder`：保留，但 BusinessDateRange 需要用逗号分割为两个占位符

**理由**：
- 复用 `formElementSchema` 中的通用属性（title、name、span、layout 等）
- 保持与 `textSchema`、`optionSchema` 一致的继承层次

### Decision 4: 日期范围的值类型

**选择**：`value` 和 `onChange` 都使用 `[string, string]` 数组格式

**用户确认**：传入的也是 `[string, string]`，`onChange` 输出 `[string, string]`

**理由**：
- 与 Ant Design RangePicker 的 API 一致
- 避免在组件内部进行额外的数组/字符串转换
- 便于后续 DSL 转换层处理

### Decision 5: 日期范围的 placeholder

**选择**：与 BusinessDate 一致，使用单一字符串，用逗号分割为开始和结束的占位符

**示例**：
```
placeholder: "开始日期，结束日期"
→ DatePicker.RangePicker placeholder: ["开始日期", "结束日期"]
```

**理由**：
- 保持配置项一致性
- 用户只需配置一个字段，降低使用复杂度

## Risks / Trade-offs

| Risk | Impact | Mitigation |
|------|--------|------------|
| moment 已废弃（推荐使用 dayjs） | 低 | Ant Design v4 仍使用 moment，v5 才迁移到 dayjs，当前项目使用 v4 |
| 日期格式不匹配导致解析失败 | 中 | 使用 moment 的严格模式，解析失败返回 null，组件显示为空 |
| 时区处理复杂 | 低 | 当前不涉及时区转换，使用本地时间 |
| RangePicker 空值处理 | 中 | 当 value 不是有效数组时，传入 null 给组件 |

## Open Questions

1. 是否需要支持禁用特定日期（如禁用周末、节假日）？
2. 是否需要支持日期范围预设（如"最近 7 天"、"本月"）？
3. `format` 配置项是否需要在属性面板中提供快捷选择（如下拉选择常用格式）？
