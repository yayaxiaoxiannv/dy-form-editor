## Context

当前表单编辑器已实现完整的"设计 → DSL 导出"流程：
- 用户在 Designable 画布上拖拽组件构建表单
- `schema2dsl.ts` 将 Designable TreeNode 转换为业务 DSL（JSON 格式）
- 用户可导出 DSL 并在运行时使用 `DynamicForm` 渲染

缺失的环节是"DSL → 设计"的逆向流程，导致用户无法：
- 将已有的表单配置导入编辑器进行二次编辑
- 在不同环境间迁移表单配置后进行可视化调整
- 通过手写 DSL 快速创建复杂表单后在编辑器中微调

**约束条件：**
- 必须与现有 `schema2dsl.ts` 的转换逻辑完全对称
- 必须支持所有已注册的物料组件（`COMPONENT_TO_TYPE` 映射表）
- 必须兼容 Formily Schema 格式，因为 Designable 内部使用 Formily  schema

## Goals / Non-Goals

**Goals:**
- 实现 `dsl2schema.ts`：将业务 DSL 数组逆向转换为 Formily JSON Schema
- 实现 `dsl2tree.ts`：将 Formily Schema 转换为 Designable TreeNode
- 在编辑器工具栏添加"导入 DSL"功能入口
- 支持从剪贴板粘贴 DSL JSON 进行导入
- 提供导入错误提示（格式错误、类型不支持等）

**Non-Goals:**
- 不支持导入 Formily Schema 以外的其他格式（如 XForm、FormCreate 等）
- 不修改现有 `schema2dsl.ts` 的导出逻辑
- 不实现批量导入多个表单文件
- 不实现 DSL 版本兼容性处理（暂只支持当前最新格式）

## Decisions

### 决策 1：使用两步转换（DSL → Schema → TreeNode）

**方案：** DSL JSON → Formily Schema → Designable TreeNode

**理由：**
- `@designable/formily-transformer` 已提供 `transformToTreeNode` 工具
- Formily Schema 是 Designable 的原生中间格式
- 复用现有转换工具，减少重复实现
- 保持与导出流程的对称性

**替代方案考虑：**
- 直接 DSL → TreeNode：需要手动构建设计器内部数据结构，复杂度高且易出错

### 决策 2：转换逻辑采用递归处理容器组件

**方案：** 对 `formBlock` 等容器组件递归处理 `children` 数组

**理由：**
- 与 `schema2dsl.ts` 的 `extractTreeNodeToDSL` 递归逻辑对称
- 支持无限层级的表单块嵌套
- 代码结构清晰，易于维护

### 决策 3：错误处理采用 TypeScript 类型守卫

**方案：** 使用类型守卫函数校验 DSL 格式，提供详细的错误信息

**理由：**
- TypeScript 编译时类型检查 + 运行时校验双重保障
- 可精确定位错误字段和原因
- 用户友好的错误提示

## Risks / Trade-offs

**[风险] DSL 格式变更导致导入失败** → 缓解：在转换入口添加版本检测，未来扩展版本兼容性

**[风险] 不支持的组件类型被跳过** → 缓解：在控制台输出警告日志，提示用户哪些组件被忽略

**[风险] 深层嵌套性能问题** → 缓解：当前场景嵌套层级有限（<10 层），暂不优化；如出现性能问题可添加层级限制

**[权衡] 暂不实现 Schema 校验** → 接受：依赖 TypeScript 类型系统，不引入 ajv 等 JSON Schema 校验库，减少依赖
