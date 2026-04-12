## Context

当前表单编辑器已有 8 个基础组件（BusinessInput, BusinessSelect, BusinessRadio, BusinessCheckbox, BusinessDate, BusinessDateRange, BusinessTable, FormBlock），但缺少 3 个常用基础组件：
- 数字输入（number）
- 多行文本（textArea）
- 开关（switch）

这些组件在表单场景中非常常见，需要补充以完善表单编辑器的功能。

## Goals / Non-Goals

**Goals:**
- 实现 3 个基础组件，每个组件包含完整的 Designable 集成
- 采用独立的 `setting.ts` 文件管理组件配置 schema
- 组件在设计器中可拖拽、可配置、可预览
- 支持 DSL 转换（schema2dsl.ts）

**Non-Goals:**
- 不涉及复杂组件（如 Transfer、TreeSelect 等）
- 不修改现有组件的行为
- 不改变设计器的核心架构

## Decisions

### 1. 组件文件结构

**决策**: 每个组件采用以下结构：
```
materials/BusinessXXX/
├── index.tsx    // 组件实现、Behavior、Resource
└── setting.ts   // 组件配置 schema
```

**理由**:
- 与现有组件（BusinessInput 等）保持一致
- `setting.ts` 独立便于管理和复用
- 为将来 `schemaFactory.ts` 重构做准备（从集中式改为分布式）

### 2. 组件实现模式

**决策**: 遵循现有组件的实现模式：
- 使用 `DnFC<T>` 类型定义组件
- 使用 `observer` 包裹支持响应式
- 导出 `Behavior`（行为定义）和 `Resource`（资源定义）

**理由**:
- 与 Designable 框架深度集成
- 保持代码风格一致性
- 便于其他开发者理解和维护

### 3. Schema 配置复用

**决策**: 
- `BusinessNumberInput` 复用 `textSchema`，添加 `min`/`max` 配置
- `BusinessTextArea` 复用 `textSchema`，添加 `rows` 配置
- `BusinessSwitch` 复用 `formElementSchema`，无需额外配置

**理由**:
- 避免重复代码
- 保持配置结构一致性
- 减少维护成本

### 4. 设计器注册

**决策**: 在 `builder.tsx` 中：
- 导入新组件
- 添加到 `Designer` 的 `sources`（资源面板）
- 添加到 `Space` 的 `children`（画布区域）

**理由**:
- 与现有组件注册方式一致
- 确保组件可拖拽到画布

## Risks / Trade-offs

- **[风险]**: 新增组件可能导致 `schemaFactory.ts` 越来越大
  - **缓解**: 采用 `setting.ts` 独立管理，为将来重构做准备

- **[风险]**: 组件实现可能与现有组件存在代码重复
  - **缓解**: 复用基础 schema（如 `textSchema`、`formElementSchema`）

- **[风险]**: 预览组件可能遗漏
  - **缓解**: 同步更新 `PreviewWidget.tsx`

## Migration Plan

1. 创建组件目录和文件
2. 实现组件核心逻辑
3. 编写配置 schema
4. 注册到设计器
5. 添加预览支持
6. 验证 DSL 转换

## Open Questions

无
