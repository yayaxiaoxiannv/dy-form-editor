## Context

当前 7 个 Business 组件的配置 schema 都集中在 `schemaFactory.ts` 中：
- `textSchema` → BusinessInput
- `optionSchema` → BusinessSelect, BusinessRadio
- `dateElementSchema` → BusinessDate, BusinessDateRange
- `checkboxSchema` → BusinessCheckbox
- `tableSchema` → BusinessTable

新的组件（BusinessNumberInput, BusinessTextArea, BusinessSwitch）已采用独立的 `setting.ts` 文件管理配置。

需要统一所有组件的结构，将现有组件的配置也抽取到各自的 `setting.ts` 文件中。

## Goals / Non-Goals

**Goals:**
- 为 7 个现有 Business 组件创建独立的 `setting.ts` 文件
- 更新组件导入路径
- 保持功能完全一致
- 统一组件结构模式

**Non-Goals:**
- 不修改 schema 的内容和行为
- 不改变设计器的使用方式
- 不影响现有功能

## Decisions

### 1. 基础 schema 的处理

**决策**: 将 `layoutSchema` 和 `formElementSchema` 保留在 `schemaFactory.ts` 作为基础工具，因为：
- 它们是通用的构建块
- 多个组件共享这些基础 schema
- 避免重复代码

**理由**:
- DRY 原则（Don't Repeat Yourself）
- 便于统一修改基础字段配置

### 2. 组件特定 schema 的抽取

**决策**: 每个组件的特定 schema（如 `textSchema`, `optionSchema` 等）移动到各自的 `setting.ts`

**理由**:
- 配置与组件实现放在一起，便于理解
- 与新的组件开发模式一致
- 便于独立维护和重构

### 3. 复用关系的处理

**决策**: 
- `checkboxSchema` 复用 `optionSchema.dataGroup` → 需要在 BusinessCheckbox/setting.ts 中导入
- 其他 schema 保持独立

## Risks / Trade-offs

- **[风险]**: `schemaFactory.ts` 仍然存在，没有完全消除
  - **缓解**: 保留基础 schema 作为工具，这是合理的设计

- **[风险]**: 组件间的 schema 引用可能产生循环依赖
  - **缓解**: checkboxSchema 复用 optionSchema 的部分配置，通过导入解决

## Migration Plan

1. 为每个组件创建 `setting.ts`
2. 移动对应的 schema 定义
3. 更新组件 `index.tsx` 的导入
4. 运行编译验证
5. 可选：清理 `schemaFactory.ts` 或保留作为导出聚合

## Open Questions

无
