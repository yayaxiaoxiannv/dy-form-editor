## Context

当前 `@dy-form/editor` 的预览功能使用 Formily 原生组件（`@formily/antd`）构建 `PreviewWidget`，与项目中实际的 `@dy-form/components` 组件库存在差异。这导致：
- 预览效果与实际运行效果不一致
- 无法真实反映 `DynamicForm` 和 `MobileDynamicForm` 的渲染行为
- 工具栏功能冗余，"查看 Schema"功能使用频率低

项目已有 `form-preview` 子包，其中实现了基于 `@dy-form/components` 的预览页面（`preview.index.tsx` 和 `mobile.index.tsx`），可作为参考实现。

**约束条件**：
- 必须保持与 `@dy-form/components` 的兼容性
- 预览弹窗需要在有限空间内展示完整表单
- 移动端预览需要模拟真实设备宽度

## Goals / Non-Goals

**Goals:**
- 移除工具栏中的"查看 Schema"按钮及相关功能
- 预览弹窗使用 `@dy-form/components` 的 `DynamicForm` 和 `MobileDynamicForm` 组件
- 加大预览弹窗宽度（1200px），提供更充裕的展示空间
- 移动端预览缩小宽度并居中，采用卡片式布局
- 保留视口切换功能（PC/移动端）
- 保留"查看业务 DSL"功能

**Non-Goals:**
- 不修改 `@dy-form/components` 组件库本身
- 不改变预览弹窗的基本交互逻辑（Modal 形式）
- 不移除"查看业务 DSL"功能
- 不修改 `form-preview` 子包的现有实现

## Decisions

### 1. 预览组件实现方式

**决策**: 在预览弹窗内部直接集成视口切换逻辑，使用 `@dy-form/components` 的 `DynamicForm` 和 `MobileDynamicForm` 组件。

**理由**:
- 减少组件层级，`PreviewWidget` 不再需要独立存在
- 预览弹窗内部切换更直观，用户操作流程更短
- 可以直接复用 `form-preview` 页面的实现模式

**替代方案考虑**:
- 方案 A: 保留 `PreviewWidget` 组件，内部改用 `@dy-form/components` → 增加组件复杂度，且该组件仅用于预览弹窗
- 方案 B: 创建两个独立预览弹窗 → 状态管理复杂，用户体验割裂

最终选择当前方案，因为它最简洁且符合用户习惯。

### 2. Schema 转换逻辑

**决策**: 保留现有的 `transformToSchema` 转换逻辑，将 Designable AST 转换为 Formily Schema，然后传递给 `DynamicForm` / `MobileDynamicForm`。

**理由**:
- `@dy-form/components` 的 `DynamicForm` 本身就是基于 Formily Schema 工作的
- 现有转换逻辑已经成熟，无需修改
- `form-preview` 项目中的示例也是直接使用 schema 对象

**数据流**:
```
Designable AST → transformToSchema → Formily Schema → DynamicForm / MobileDynamicForm
```

### 3. 预览弹窗布局

**决策**: 
- PC 端：1200px 宽度，居中显示，无额外容器样式
- 移动端：max-w-md (约 448px) 宽度，居中，卡片式布局，灰色背景

**理由**:
- PC 端需要更大空间展示复杂表单
- 移动端需要模拟真实设备宽度，卡片式布局更贴近实际效果
- 参考 `form-preview` 的 `mobile.index.tsx` 实现

### 4. 移除"查看 Schema"功能

**决策**: 直接删除"查看 Schema"按钮、相关状态和弹窗。

**理由**:
- 该功能使用频率低（从开发经验判断）
- "查看业务 DSL"功能已能满足开发者调试需求
- 减少界面复杂度，提升用户体验

## Risks / Trade-offs

- **[Risk]** 移除"查看 Schema"后，开发者调试可能不便 → **Mitigation**: 保留"查看业务 DSL"功能，开发者仍可查看转换后的 DSL
- **[Risk]** `@dy-form/components` 的 API 可能与当前 Schema 格式不完全兼容 → **Mitigation**: 通过 `transformToSchema` 转换后的 Schema 已经是标准 Formily Schema，`DynamicForm` 应该能直接消费
- **[Risk]** 预览弹窗内切换视口可能导致表单状态丢失 → **Mitigation**: 在切换时保持 `previewSchema` 状态不变，仅切换渲染组件
- **[Trade-off]** 失去直接查看原始 Formily Schema 的能力，但换取更简洁的界面和更真实的预览效果

## Open Questions

- 是否需要提供快捷键快速打开预览弹窗？（可选优化）
- 是否需要支持预览时的表单提交回调展示？（参考 `form-preview` 的实现）
