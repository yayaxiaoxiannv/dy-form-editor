## Context

**背景：**
- 已完成：`editor` 包实现表单配置和 schema 导出
- 参考代码：`bak/form-components` 目录提供了基于 antd-mobile + shadcn/ui 的完整实现
- 目标技术栈：Ant Design V4 + Less（项目已安装 antd@4.24.0）
- 架构要求：支持桌面端（`/src/desktop`）和未来的移动端皮肤（`/src/mobile`）

**当前状态：**
- `packages/form-components/src/desktop` 目录已创建但为空
- `form-type.d.ts` 已定义完整的 schema 类型系统
- `packages/form-preview` 已配置 TanStack Router，等待实现预览页面

**约束：**
- Ant Design V4 API（非 V5）
- Less 样式预处理器
- 保持与参考代码相同的正交架构（schema 定义与渲染器分离）

## Goals / Non-Goals

**Goals:**
- 实现桌面端渲染框架（registry 注册机制、递归渲染器、事件系统）
- 实现文本类组件（DInput、DNumberInput、DTextArea）的 Ant Design V4 适配
- 实现 form-preview 预览页面，可加载 schema 并渲染
- 预留移动端皮肤扩展点（`/src/mobile` 目录结构）

**Non-Goals:**
- 移动端皮肤实现（后续任务）
- 复杂组件（Table、Transfer、TreeSelect 等）的实现
- 表单 schema 编辑功能（已在 editor 包完成）

## Decisions

### 1. 架构模式：正交分离

**决策：** 采用 Schema 定义与渲染器完全分离的架构

```
┌─────────────────────────────────────────────────────────┐
│                    Schema (form-type.d.ts)              │
│  TInput | TSelect | TDate | TFormBlock | ...            │
└─────────────────────────────────────────────────────────┘
                          │
                          │ 纯数据传递
                          ▼
┌─────────────────────────────────────────────────────────┐
│              DynamicForm (渲染引擎)                      │
│  • 解析 schema                                           │
│  • 递归渲染节点                                          │
│  • 管理表单状态 (antd Form.useForm)                     │
│  • 事件联动系统                                          │
└─────────────────────────────────────────────────────────┘
                          │
                          │ 根据 type 分发
                          ▼
┌─────────────────────────────────────────────────────────┐
│           Component Registry (registry.ts)              │
│  { text: DInput, select: DSelect, ... }                 │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│         Concrete Components (/desktop/components)        │
│  DInput.tsx | DSelect.tsx | DFormBlock.tsx | ...        │
└─────────────────────────────────────────────────────────┘
```

**理由：**
- 参考代码已验证此架构的可行性
- 便于未来扩展移动端皮肤（只需替换 registry 映射）
- Schema 可独立于 UI 框架演进

**替代方案：**
- 方案 A：在 schema 中内联渲染逻辑 → 耦合过紧，无法切换皮肤
- 方案 B：使用 React Context 传递渲染器 → 增加复杂度，收益有限

### 2. 组件库选择：Ant Design V4

**决策：** 使用 Ant Design V4（项目已有依赖）

**理由：**
- 项目已安装 `antd@4.24.0`
- 桌面端场景成熟稳定
- API 与 antd-mobile 相似，迁移成本低

**适配要点：**
- `Input` 组件 API 基本兼容
- `Form.Item` 布局系统更强大（支持 horizontal/vertical）
- 无需 Portal 根节点（不同于 mobile 的样式隔离需求）

### 3. 事件联动系统

**决策：** 保持参考代码的事件设计

```typescript
interface FormEventContext {
    form: FormInstance;
    getValue: (path: string) => any;
    setValue: (path: string, value: any) => void;
}

type FormEvents = Record<string, (val: any, context: FormEventContext) => void>;
```

**使用示例：**
```typescript
// Schema 定义
{ type: 'text', name: 'price', $change: 'updateTotal' }

// 事件注册
events: {
    updateTotal: (val, ctx) => {
        const quantity = ctx.getValue('quantity');
        ctx.setValue('total', val * quantity);
    }
}
```

**理由：**
- 支持跨字段联动
- 封装 `lodash-es` 的 `get/set` 处理深层路径
- 与 Ant Design Form 实例无缝集成

### 4. 目录结构

```
packages/form-components/src/
├── desktop/
│   ├── components/          # 具体组件实现
│   │   ├── DInput.tsx
│   │   ├── DNumberInput.tsx
│   │   ├── DTextArea.tsx
│   │   ├── DFormBlock.tsx
│   │   └── ...
│   ├── registry.ts          # 组件注册表
│   ├── DynamicForm.tsx      # 核心渲染引擎
│   └── index.ts             # 统一导出
├── mobile/                  # 预留（后续实现）
├── base/                    # 与 UI 无关的基础逻辑
│   ├── SchemaBuilder.ts
│   └── ...
└── form-type.d.ts           # 类型定义
```

**理由：**
- 清晰的皮肤隔离（desktop vs mobile）
- 与参考代码结构对应，便于对照迁移

## Risks / Trade-offs

| 风险 | 影响 | 缓解措施 |
|------|------|----------|
| Ant Design V4 与 V5 API 差异 | 可能遇到不兼容的 API | 严格限制使用 V4 文档验证的 API，不引入 V5 特性 |
| 事件联动系统的循环依赖 | 可能导致无限渲染循环 | 在 `setValue` 中增加变更检测，避免相同值触发更新 |
| 深层路径性能问题 | `lodash-es` 的 `get/set` 在深层嵌套时可能慢 | 当前 schema 层级较浅（≤3 层），性能可接受；后续可优化缓存 |
| 移动端皮肤延期 | `/mobile` 目录长期空置 | 在 design.md 中明确标注为后续任务，避免范围蔓延 |

## Migration Plan

**部署步骤：**
1. 安装依赖：`pnpm add antd@^4.x lodash-es` 到 `@dy-form/components`
2. 创建基础文件：`registry.ts`、`DynamicForm.tsx`、组件文件
3. 实现文本组件：DInput、DNumberInput、DTextArea
4. 实现预览页面：在 `form-preview` 中创建路由和演示页面
5. 测试验证：导入 editor 导出的 schema 进行渲染测试

**回滚策略：**
- 新功能在独立目录 `/src/desktop`，不影响现有代码
- 如遇到问题，可暂时不导出新模块

## Open Questions

1. **样式方案：** 使用 Less 变量还是硬编码 Tailwind 类名？
   - 倾向：Less 变量（与 Ant Design 主题系统一致）

2. **表单提交按钮：** 是否需要内置提交按钮，还是完全由父组件控制？
   - 倾向：提供默认按钮，但支持自定义（通过 props 覆盖）

3. **数据源拉取：** `$datasource` 是同步注入还是支持异步拉取？
   - 倾向：参考代码已实现同步注入，异步拉取可作为增强功能后续添加
