## Context

第二阶段已完成三栏式工作区布局，但左侧物料区和中间画布区仍是占位文本。当前 `builder.tsx` 使用 `ViewportPanel` 包裹静态 div，无法渲染真实的表单组件。

**技术约束：**
- 使用 `@designable/formily-antd` 提供的标准物料
- 物料需要挂载 `Resource` 和 `Behavior` 元数据
- 画布渲染需要通过 `ComponentTreeWidget` 桥接 AST 与 React 组件

## Goals / Non-Goals

**Goals:**
- 左侧物料区展示可拖拽的 Ant Design 组件（Input、Select、Radio 等）
- 中间画布区根据 AST 渲染真实组件
- 实现大纲树视图，展示组件层级关系
- 支持拖拽物料到画布并正确渲染

**Non-Goals:**
- 属性配置面板（第四阶段）
- 自定义物料封装（后续阶段）
- 表单验证规则配置（后续阶段）

## Decisions

### 1. 物料组件选择

**决策**: 使用 `@designable/formily-antd` 导出的物料组件

**理由:**
- 已封装完整的 `Resource` + `Behavior` + `View` 三元组
- 支持拖拽规则和嵌套限制
- 自动生成 Schema 初始化数据

**物料列表:**
- 基础输入：`Input`、`Password`、`NumberPicker`、`TextArea`
- 选择类：`Select`、`Radio`、`Checkbox`、`Cascader`、`TreeSelect`
- 日期时间：`DatePicker`、`TimePicker`
- 布局类：`FormLayout`、`Card`、`Space`

### 2. 画布渲染组件

**决策**: 使用 `ComponentTreeWidget` 替代静态 div

**理由:**
- `ComponentTreeWidget` 是引擎与 React 渲染层的桥梁
- 根据 AST Node Name 自动匹配 `components` 字典中的组件
- 支持动态增删改节点

### 3. 大纲树实现

**决策**: 使用 `TreeWidget` 组件实现大纲树视图

**理由:**
- `TreeWidget` 是 Designable 提供的标准树形组件
- 自动订阅引擎 AST 状态变化
- 支持节点选中、拖拽排序、右键菜单

### 4. 物料分组策略

**决策**: 按功能分组展示物料

**分组结构:**
```
基础输入
├── Input
├── Password
├── NumberPicker
└── TextArea

选择组件
├── Select
├── Radio
├── Checkbox
└── Cascader

日期时间
├── DatePicker
└── TimePicker

布局组件
├── FormLayout
├── Card
└── Space
```

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 物料组件类型不匹配 | 画布渲染失败 | 确保 `ComponentTreeWidget.components` 包含所有物料 |
| 拖拽规则冲突 | 无法放置或错误嵌套 | 依赖 `@designable/formily-antd` 预定义的 Behavior |
| 大纲树同步延迟 | 选中状态不一致 | 确保单一引擎实例，避免多 Context |
| 大量物料性能问题 | 左侧面板渲染卡顿 | 后续引入虚拟滚动 |

## Migration Plan

### 部署步骤

1. 从 `@designable/formily-antd` 导入物料组件
2. 在左侧添加 `ResourceWidget` 展示物料
3. 在画布区添加 `ComponentTreeWidget` 渲染组件
4. 在大纲树 Tab 添加 `TreeWidget`
5. 验证拖拽和渲染功能

### 回滚策略

- 代码变更通过 Git 回滚
- 无依赖变更，回滚风险低

## Open Questions

- 是否需要支持物料搜索功能？
- 是否需要支持自定义物料分组折叠/展开？
- 大纲树是否需要支持拖拽排序？
