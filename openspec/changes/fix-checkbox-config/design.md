## Context

当前复选框组件（BusinessCheckbox）的配置 schema 仅包含 `useCheckAll` 字段，缺少了与选择器（BusinessSelect）和单选框（BusinessRadio）一致的基础配置字段。

**现状分析：**
- `BusinessSelect` 配置：包含 basicGroup（formElementSchema + mode + $datasource）和 dataGroup
- `BusinessRadio` 配置：与 BusinessSelect 一致
- `BusinessCheckbox` 配置：仅有 useCheckAll 和 dataGroup

**类型定义分析（`@dy-form/components`）：**
- `TSelect extends TOption`：有 `mode?: 'single' | 'multiple'`
- `TRadio extends TOption`：有 `mode?: 'single' | 'multiple'`
- `TCheckbox extends TOption`：**没有** `mode` 字段覆盖，继承但实际不使用（复选框始终为多选）
- `TCheckbox` 特有：`useCheckAll: boolean`

**约束条件：**
- 复选框没有 mode 字段（始终为多选，value 类型为 `string[]`）
- 需要保留 `useCheckAll` 字段
- 需要保持与 schemaFactory 的复用关系

## Goals / Non-Goals

**Goals:**
- 使复选框配置与选择器、单选框保持一致的配置结构
- 补充缺失的基础配置字段（mode、$datasource、$change 等）
- 保留复选框特有的 `useCheckAll` 字段
- 不改变组件的运行时行为

**Non-Goals:**
- 不修改复选框组件的渲染逻辑
- 不修改 DSL 类型定义
- 不修改数据源处理逻辑

## Decisions

### Decision 1: 基于 formElementSchema 构建基础配置

**选择：** 使用 `formElementSchema` 作为基础，添加 `$datasource` 和 `useCheckAll` 字段

**理由：**
- 复选框没有 mode 字段（始终为多选），不适合直接复用 `optionSchema.basicGroup`
- `formElementSchema` 包含了所有通用布局属性（span, layout, title, name, disabled, hidden, classNames）
- 只添加复选框需要的字段：`$datasource`（动态数据源）和 `useCheckAll`（全选功能）

**备选方案：**
- 方案 A：直接复用 `optionSchema.basicGroup`，移除 mode 字段
  - 优点：与 Select/Radio 更一致
  - 缺点：需要额外的展开操作，代码不够清晰
- 方案 B：为 Checkbox 单独创建 checkboxBasicSchema
  - 优点：完全定制，更灵活
  - 缺点：增加维护成本，重复代码多

**最终选择：** 基于 `formElementSchema`，添加复选框特有字段

### Decision 2: 保留 useCheckAll 字段位置

**选择：** 将 `useCheckAll` 字段放在 basicGroup 中，作为复选框的特有配置

**理由：**
- `useCheckAll` 是复选框的核心特性
- 放在基础设置分组中便于用户发现和使用
- 与现有的 UI 布局保持一致

## Risks / Trade-offs

**[Risk] → Mitigation**
- 配置字段增加可能导致配置面板变长 → 使用 CollapseItem 分组，保持界面整洁
- 用户可能不理解 mode 字段（复选框默认就是多选） → 在字段描述中添加说明
- 动态数据源标识 $datasource 可能与现有静态数据源冲突 → 保持现有 dataGroup 结构不变，静态数据优先

## Migration Plan

**部署步骤：**
1. 修改 `packages/editor/src/materials/BusinessCheckbox/setting.ts`
2. 更新配置 schema 结构
3. 测试配置面板显示
4. 验证配置保存和加载功能

**回滚策略：**
- 回滚 `setting.ts` 文件到修改前版本即可
- 不影响已保存的表单配置（新增字段为可选）

## Open Questions

无
