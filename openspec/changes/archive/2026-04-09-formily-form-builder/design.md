## Context

`@dy-form/editor` 子项目当前为 Vite + React + TypeScript 的初始模板状态，缺乏核心的表单可视化编排能力。项目采用 pnpm workspace 管理，与 `@dy-form/form-preview` 子包独立部署。

**技术约束：**
- Ant Design 版本：v4.24.0（已安装）
- React 版本：18.3.1
- 构建工具：Vite 7.2.4
- 路由方案：TanStack Router

**Formily 技术栈说明：**
- `@formily/core`: 表单状态管理核心引擎
- `@formily/react`: React 渲染适配器
- `@formily/antd`: Ant Design v4 组件桥接器
- `@designable/core`: 可视化编排引擎核心（基于 AST）
- `@designable/react`: React 渲染器
- `@designable/formily-antd`: Formily + Ant Design 物料桥接器

## Goals / Non-Goals

**Goals:**
- 实现基于 Formily Designable 的可视化表单设计器
- 支持 Ant Design v4 组件物料的拖拽生成
- 提供三栏式工作区布局（物料区、画布区、属性面板区）
- 支持表单 Schema 实时预览与导出
- 第一阶段完成引擎挂载和基础布局

**Non-Goals:**
- 自定义物料开发（第二阶段）
- 表单联动逻辑配置（后续阶段）
- 多语言国际化配置（后续阶段）
- 与 `@dy-form/form-preview` 的联调（独立变更）

## Decisions

### 1. 样式引入策略

**决策**: 显式全量引入 `antd/dist/antd.css`

**理由:** 
- Designable 画布中的组件样式依赖于完整的 Antd 样式表
- Vite 的 CSS 模块化可能导致样式隔离
- 显式引入确保画布预览与生产环境一致

**替代方案:**
- 使用 `@import` 按需引入 → 可能导致样式缺失
- 通过 PostCSS 自动注入 → 增加构建复杂度

### 2. 引擎实例化位置

**决策**: 在组件内使用 `useMemo` 创建引擎实例

**理由:**
- 确保引擎生命周期与 React 组件同步
- 避免闭包引用导致的状态不一致
- 符合 Designable 官方推荐模式

### 3. 路由组织

**决策**: 使用 TanStack Router 的 `/builder` 路由

**理由:**
- 与现有路由结构保持一致
- 支持未来扩展多个设计器实例
- 便于权限控制和路由守卫

### 4. 布局方案

**决策**: 使用原生 CSS Flexbox 布局

**理由:**
- 项目已集成 TailwindCSS 4
- 避免引入额外的布局库
- Flexbox 足以满足三栏布局需求

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| Antd v4 样式与 TailwindCSS 冲突 | 样式覆盖问题 | 通过 CSS 层级和选择器隔离 |
| Designable 引擎性能 | 大型表单卡顿 | 后续引入虚拟滚动和懒加载 |
| Formily 学习曲线 | 开发效率降低 | 编写内部开发文档 |
| 版本兼容性 | 依赖冲突风险 | 锁定版本号，定期更新 |

## Migration Plan

### 部署步骤

1. 安装 Formily/Designable 依赖
2. 创建引擎挂载组件和路由
3. 构建三栏布局框架
4. 集成物料和属性面板
5. 测试和验证

### 回滚策略

- 依赖通过 pnpm 安装，可通过 `pnpm uninstall` 快速移除
- 路由变更通过 Git 回滚
- 无数据库或 API 变更，回滚风险低

## Open Questions

- 是否需要支持多语言物料描述？
- 表单 Schema 存储方案（LocalStorage vs 后端 API）？
- 是否需要支持撤销/重做功能（第一阶段）？
