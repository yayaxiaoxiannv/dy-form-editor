## Context

当前 `ColumnAdvancedSetter` 和 `TableColumnSetter` 组件中的表单配置弹窗使用不同的布局方式：

- `ColumnAdvancedSetter`: 使用 flex 布局 (`display: 'flex', gap: 8`) 排列 label 和 value 输入框，但缺乏统一的宽度控制，导致不对齐
- `TableColumnSetter`: 在选项数据配置弹窗中使用 Ant Design Table，列宽使用百分比，但标签列和值列的输入框没有固定宽度约束

两个组件都使用 Ant Design 4.x 和 Formily，需要统一的视觉风格。

## Goals / Non-Goals

**Goals:**
- 统一静态数据配置和数据列配置中选项编辑的布局风格
- 实现 label 列和 value 列的输入框严格对齐
- 保持代码简洁，不引入额外的依赖库
- 使用 Ant Design 的 Form 和 Grid 系统实现布局

**Non-Goals:**
- 不改变现有的数据结构（`datasource` 数组格式保持不变）
- 不修改组件的 API 接口
- 不涉及其他配置组件的改动

## Decisions

### 决策 1：使用 Ant Design Form + Col 布局系统

**选择**: 使用 `Form` + `Row` + `Col` 组合替代当前的 flex 布局

**理由**:
- Ant Design 的 Grid 系统提供统一的 24 栅格布局，易于控制对齐
- Form 组件内置 label 对齐支持
- 与现有 Ant Design 技术栈一致，无需引入新依赖

**备选方案**:
- 使用 CSS Grid: 更灵活但需要自定义样式较多
- 使用 Table 布局: 语义化不如 Grid 清晰

### 决策 2：固定 label 和 value 列的宽度比例

**选择**: label 列占 45%，value 列占 45%，操作按钮占 10%

**理由**:
- 给标签和值提供相等的编辑空间
- 预留足够空间给删除按钮
- 符合常见的键值对编辑 UI 模式

### 决策 3：保持组件结构一致性

**选择**: `ColumnAdvancedSetter` 和 `TableColumnSetter` 中的选项编辑使用相同的布局组件

**理由**:
- 代码复用，可以提取公共子组件
- 视觉风格统一
- 便于后续维护

## Risks / Trade-offs

**[样式覆盖风险]**: Ant Design Form 的默认样式可能与现有布局冲突
→ **缓解**: 使用局部内联样式，避免全局 CSS 污染

**[弹窗宽度限制]**: 600px 的弹窗宽度在栅格布局下可能显得拥挤
→ **缓解**: 保持当前弹窗宽度，使用 `size="small"` 的输入框

**[代码重复]**: 两个组件中需要实现相似的布局逻辑
→ **缓解**: 未来可考虑提取公共的 `OptionEditor` 组件

## Migration Plan

1. 修改 `ColumnAdvancedSetter.tsx`: 将静态选项列表的 flex 布局改为 Form + Row + Col
2. 修改 `TableColumnSetter.tsx`: 将选项数据配置弹窗的 Table 布局改为 Form + Row + Col
3. 测试两个组件的视觉效果，确保对齐一致
4. 无需数据迁移，无需回滚策略（仅 UI 变更）

## Open Questions

无
