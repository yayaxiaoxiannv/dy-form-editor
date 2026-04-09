## Context

第一阶段已完成 Formily Designable 引擎的实例化和基础占位页面。当前 `builder.tsx` 仅显示简单的占位文本，缺乏 IDE 级别的工作区布局。

**技术约束：**
- 使用 `@designable/react` 提供的标准布局组件
- 保持 Ant Design v4 样式系统
- 布局组件需消费引擎上下文自动处理状态

## Goals / Non-Goals

**Goals:**
- 实现标准三栏式工作区布局（左侧物料/大纲区、中间画布区、右侧属性面板区）
- 左侧面板支持多 Tab 切换（组件库、大纲树）
- 左右面板支持折叠/展开状态管理
- 画布区接管 DOM 事件，为后续拖拽做准备

**Non-Goals:**
- 实际物料注入（第三阶段）
- AST 大纲树渲染（第四阶段）
- 属性配置表单（第四阶段）
- 拖拽功能实现（第三/四阶段）

## Decisions

### 1. 布局组件选择

**决策**: 使用 `@designable/react` 标准布局组件而非自定义 Flex 布局

**理由:**
- 布局组件内部维护与引擎的状态同步
- 自动处理面板折叠/展开的状态机
- 屏蔽底层 CSS 布局复杂性
- 符合 Designable 官方最佳实践

**替代方案:**
- 自定义 Flex 布局 → 需手动管理状态同步，增加复杂度

### 2. 组件嵌套结构

**决策**: 采用标准嵌套树：`StudioPanel` → `CompositePanel` + `Workspace` + `SettingsPanel`

**架构说明:**
```
StudioPanel (IDE 级全局容器)
├── CompositePanel (左侧侧边栏，多 Tab 切换)
│   ├── Item: 组件库
│   └── Item: 大纲树
├── Workspace (中心逻辑工作区，绑定 AST 树)
│   └── Workbench (视图工作台)
│       └── ViewportPanel (物理视口，接管 DOM 事件)
└── SettingsPanel (右侧属性面板，订阅 Selection 状态)
```

### 3. 样式引入策略

**决策**: 显式引入 `@designable/react/dist/bundle.css`

**理由:**
- 布局组件依赖 Designable 基础样式
- 确保面板定位、过渡动画正确渲染
- 与第一阶段 Antd 样式无冲突

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| 布局组件样式冲突 | 面板显示异常 | 通过浏览器 DevTools 调试覆盖样式 |
| 视口事件捕获失败 | 拖拽功能异常 | 第三阶段验证碰撞检测和提示线 |
| 面板状态不同步 | 折叠/展开异常 | 确保单一引擎实例，避免多 Context |
| 响应式布局问题 | 小屏幕显示异常 | 后续阶段添加媒体查询和最小宽度限制 |

## Migration Plan

### 部署步骤

1. 在 `builder.tsx` 中引入标准布局组件
2. 替换占位页面为三栏布局结构
3. 引入 `bundle.css` 样式
4. 验证面板切换和折叠功能

### 回滚策略

- 代码变更通过 Git 回滚
- 无依赖变更，回滚风险低
- 保留第一阶段代码作为参考

## Open Questions

- 是否需要支持自定义面板宽度拖拽调整？
- 是否需要添加顶部工具栏（撤销/重做、保存、预览）？
- 是否需要支持多 Workspace 切换（多文档编辑）？
