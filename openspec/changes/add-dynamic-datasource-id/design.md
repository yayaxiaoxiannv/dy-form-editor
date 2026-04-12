## Context

当前项目中，只有表格列的子表单配置（`ColumnAdvancedSetter`）支持动态数据源标识（`$datasource`）配置。然而，`select`、`radio`、`checkbox` 等组件在 `optionSchema` 中仅支持静态数据配置（`datasource` 数组），无法使用动态数据源。

这导致：
1. **功能不一致**：表格列的子表单可以配置动态数据源，但独立的 `select`/`radio`/`checkbox` 组件不能
2. **配置分散**：动态数据源标识只在弹窗中配置，基础配置中缺失

## Goals / Non-Goals

**Goals:**
- 在 `optionSchema` 的基础设置中添加 `动态数据源标识` 字段（`$datasource`）
- 修改 `ColumnAdvancedSetter` 弹窗中的标签文字：从 `动态数据源接口 (API)` 改为 `动态数据源标识`
- 保持数据结构不变：`$datasource` 仍为字符串类型，存储数据源标识符

**Non-Goals:**
- 不改变动态数据源的使用方式（仍由运行时根据 `$datasource` 标识获取数据）
- 不修改静态数据配置（`datasource` 数组）的结构和行为
- 不涉及数据源标识的验证或解析逻辑

## Decisions

### 1. 字段位置设计

**选择**: 将 `$datasource` 放在 `optionSchema` 的基础设置中，与 `mode` 同级

**理由**:
- 基础设置是用户首先看到的配置区域，易于发现
- 与静态数据配置（`datasource`）分离，结构清晰
- 所有复用 `optionSchema` 的组件（`select`、`radio`、`checkbox`）自动获得该配置

**实现**:
```typescript
export const optionSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      mode: { /* ... */ },
      $datasource: {  // 新增
        title: '动态数据源标识',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
    },
  },
  dataGroup: { /* 静态数据配置保持不变 */ },
};
```

### 2. 字段命名

**选择**: 使用 `$datasource` 作为字段名

**理由**:
- `$` 前缀表示动态/特殊含义，符合项目约定（如 `$ref`、`$async`）
- 与 `datasource`（静态数组）区分明显
- 保持与 `ColumnAdvancedSetter` 的数据结构一致

### 3. 标签文字修改

**选择**: 将 `ColumnAdvancedSetter` 弹窗中的 `动态数据源接口 (API)` 改为 `动态数据源标识`

**理由**:
- "标识" 更准确：该字段存储的是数据源的标识符/键名，而非完整的 API 地址
- 去掉 `(API)` 避免误导：标识符不一定是 API 地址，可能是字典编码、数据源名称等
- 与基础配置中的字段标签保持一致

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 现有组件配置不包含 `$datasource` 字段，可能导致兼容性问题 | 字段为可选，不存在时组件正常渲染静态数据 |
| 用户可能混淆 `动态数据源标识` 和 `静态数据配置` 的优先级 | 后续可在文档或 UI 提示中说明：动态数据源优先于静态数据 |
| 字段名 `$datasource` 以 `$` 开头，可能与某些 JSON 处理库冲突 | 项目使用 Formily AST，支持 `$` 开头的字段名 |

## Migration Plan

### 部署步骤
1. 修改 `ColumnAdvancedSetter.tsx`：弹窗标签文字从 `动态数据源接口 (API)` 改为 `动态数据源标识`
2. 修改 `schemaFactory.ts`：在 `optionSchema.basicGroup.properties` 中添加 `$datasource` 字段
3. 测试：为 `select`/`radio`/`checkbox` 组件配置动态数据源标识，保存并预览

### 回滚策略
- 回滚代码到修改前版本
- 现有数据不受影响（`$datasource` 为可选字段）

## Open Questions

1. **动态数据源和静态数据同时配置时的优先级？** 建议：动态数据源优先，若 `$datasource` 存在则忽略 `datasource`
2. **是否需要支持动态数据源的参数配置？** 当前仅支持标识符，后续可扩展参数配置功能
