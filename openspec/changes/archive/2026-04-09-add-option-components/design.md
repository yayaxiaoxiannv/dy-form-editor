## Context

在 BusinessInput 完成后，项目需要继续实现选项类组件（下拉选择、单选框）。这类组件的共性需求是：
1. 需要配置选项数据源（datasource）
2. 数据结构为 KV 数组：`{ label: string, value: string }[]`
3. 需要可视化的数据源编辑器

Designable 的 `@designable/react-settings-form` 提供了内置的 `DataSourceSetter` 组件，可以完美满足这一需求。

## Goals / Non-Goals

**Goals:**
- 扩展 schemaFactory，添加 `optionSchema` 定义
- 实现 BusinessSelect 组件（下拉选择，支持单选/多选）
- 实现 BusinessRadio 组件（单选框）
- 使用 DataSourceSetter 作为选项数据的可视化配置器
- 在 builder.tsx 中注册新组件

**Non-Goals:**
- 不涉及 BusinessCheckbox（复选框）的实现（留待后续变更）
- 不修改 DataSourceSetter 的行为（使用默认配置）
- 不支持树形嵌套选项（如 Select 的 `<OptGroup>`）

## Decisions

### Decision 1: optionSchema 设计

**选择**：基于 `formElementSchema` 继承，添加选项类特有配置

```typescript
export const optionSchema = {
  ...formElementSchema, // 继承基础属性
  mode: { ... },        // 单选/多选模式
  showSearch: { ... },  // 支持搜索
  datasource: { ... },  // 静态选项数据（使用 DataSourceSetter）
  $datasource: { ... }, // 动态数据源标识
  $change: { ... },     // 事件标识
};
```

**理由**：
- 复用 `formElementSchema` 中的通用属性（title、name、placeholder、disabled 等）
- 保持与 `textSchema` 一致的继承层次
- 为后续 BusinessCheckbox 提供统一的 Schema 基础

### Decision 2: DataSourceSetter 集成

**选择**：使用 `@designable/react-settings-form` 内置的 `DataSourceSetter`

**方案**：
```typescript
datasource: {
  title: '静态选项数据',
  type: 'array',
  'x-decorator': 'FormItem',
  'x-component': 'DataSourceSetter',
}
```

**替代方案**：
- 方案 A：手动实现选项编辑器（Input 列表）
  - 缺点：重复造轮子，功能不如内置组件完善
- 方案 B：使用 JSON 编辑器
  - 缺点：用户体验差，容易格式错误

**理由**：
- DataSourceSetter 提供树形/列表数据编辑器
- 支持添加、删除、排序、嵌套等完整功能
- 与 Designable 生态无缝集成

### Decision 3: BusinessRadio 属性收敛

**选择**：从 `optionSchema` 中剔除不适用于 Radio 的属性

```typescript
const { mode, showSearch, allowClear, ...radioSchema } = optionSchema;
```

**剔除的属性**：
- `mode`：单选框天然是单选，不需要切换单选/多选
- `showSearch`：单选框不支持搜索
- `allowClear`：单选框不支持清除

**理由**：
- 保持属性面板简洁，只展示适用的配置
- 避免用户配置无效属性导致运行时错误
- 符合 Ant Design Radio.Group 的 API 设计

### Decision 4: 数据结构映射

**选择**：datasource 直接映射为 Ant Design 组件的 `options` 属性

```typescript
<AntdSelect options={datasource || []} />
```

**Ant Design 期望的格式**：
```typescript
{ label: string, value: string, disabled?: boolean }[]
```

**理由**：
- Ant Design v4+ 原生支持 `options` 属性
- 无需手动转换为 `<Option>` 子组件
- 与 DataSourceSetter 输出格式一致

## Risks / Trade-offs

| Risk | Impact | Mitigation |
|------|--------|------------|
| DataSourceSetter 行为不符合预期 | 中 | 提前验证组件功能，必要时自定义 |
| 选项数据结构需要扩展（如 disabled） | 低 | DataSourceSetter 支持添加额外字段 |
| BusinessRadio 与 BusinessSelect 代码重复 | 中 | 提取公共渲染逻辑为 hooks 或工具函数 |
| 移动端布局适配 | 低 | 使用 CSS 媒体查询，类似 BusinessInput |

## Open Questions

1. 是否需要支持选项的 `disabled` 字段？DataSourceSetter 默认支持，但需要在 Schema 中声明
2. 是否需要为 `$datasource` 动态数据源提供更友好的配置 UI（如 API 地址选择器）？
3. BusinessRadio 是否需要支持 `optionType`（按钮模式/普通模式）？
