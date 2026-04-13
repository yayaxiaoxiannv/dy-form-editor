# Transformer 测试文档

## 测试文件说明

本目录包含以下测试文件：

### 1. `dsl2schema.test.ts` (30 个测试用例)
测试 `transformDSLToSchema` 函数，验证 DSL 到 Formily Schema 的转换。

**测试覆盖范围：**
- 基础功能测试（空数组、单个组件、FormBlock 特殊处理）
- 文本类组件（text、textArea、number）
- 选项类组件（select、radio、checkbox、treeSelect、transfer）
- 日期时间类组件（time、date、dateRange）
- 文件上传组件（file）
- 表格组件（table）
- 开关和自定义组件（switch、custom）
- FormBlock 容器组件（单层嵌套、多层嵌套、空 children）
- 通用属性（hidden、classNames、rules、disabled）
- 事件属性（$change、$valid、$datasource）
- 多组件混合测试
- 不支持的组件类型处理

### 2. `schema2dsl.test.ts` (27 个测试用例)
测试 `transformTreeNodeToDSL` 函数，验证 Designable TreeNode 到 DSL 的转换。

**测试覆盖范围：**
- 基础功能测试（空树、单个节点、多个同级节点）
- 文本类组件（BusinessInput、BusinessTextArea、BusinessNumberInput）
- 选项类组件（BusinessSelect、BusinessRadio、BusinessCheckbox、BusinessTreeSelect、BusinessTransfer）
- 日期时间类组件（BusinessTime、BusinessDate、BusinessDateRange）
- 文件上传组件（BusinessFileUpload）
- 表格组件（BusinessTable）
- 开关和自定义组件（BusinessSwitch、BusinessCustom）
- FormBlock 容器组件（单层嵌套、多层嵌套、空 children）
- 通用属性（hidden、disabled、classNames）
- 不支持的组件类型处理
- 复杂场景测试

### 3. `integration.test.ts` (9 个测试用例)
集成测试，验证 DSL ↔ Schema ↔ DSL 的循环转换和复杂场景。

**测试覆盖范围：**
- DSL → Schema → DSL 循环测试
- FormBlock 嵌套转换测试
- 复杂表单场景测试（包含所有组件类型）
- 边界情况测试（空 FormBlock、混合不支持组件）
- Schema 转换验证

## 运行测试

### 运行所有测试
```bash
pnpm test
```

### 运行 Transformer 相关测试
```bash
pnpm test -- packages/editor/src/transformer/__tests__/
```

### 运行单个测试文件
```bash
# 运行 dsl2schema 测试
pnpm test -- packages/editor/src/transformer/__tests__/dsl2schema.test.ts

# 运行 schema2dsl 测试
pnpm test -- packages/editor/src/transformer/__tests__/schema2dsl.test.ts

# 运行集成测试
pnpm test -- packages/editor/src/transformer/__tests__/integration.test.ts
```

### 运行特定测试用例
```bash
# 运行包含特定描述的测试
pnpm test -- -t "FormBlock"
```

## 测试覆盖率

当前测试覆盖的核心功能：

| 组件类型 | DSL → Schema | Schema/TreeNode → DSL | 覆盖率 |
|---------|-------------|----------------------|--------|
| BusinessInput | ✅ | ✅ | 100% |
| BusinessTextArea | ✅ | ✅ | 100% |
| BusinessNumberInput | ✅ | ✅ | 100% |
| BusinessSelect | ✅ | ✅ | 100% |
| BusinessRadio | ✅ | ✅ | 100% |
| BusinessCheckbox | ✅ | ✅ | 100% |
| BusinessTreeSelect | ✅ | ✅ | 100% |
| BusinessTransfer | ✅ | ✅ | 100% |
| BusinessTime | ✅ | ✅ | 100% |
| BusinessDate | ✅ | ✅ | 100% |
| BusinessDateRange | ✅ | ✅ | 100% |
| BusinessFileUpload | ✅ | ✅ | 100% |
| BusinessTable | ✅ | ✅ | 100% |
| BusinessSwitch | ✅ | ✅ | 100% |
| BusinessCustom | ✅ | ✅ | 100% |
| FormBlock | ✅ | ✅ | 100% |

### 属性覆盖

| 属性类型 | 测试状态 |
|---------|---------|
| 基础属性（name, title, span, layout） | ✅ |
| 状态属性（disabled, hidden） | ✅ |
| 样式属性（classNames） | ✅ |
| 校验属性（rules） | ✅ |
| 事件属性（$change, $valid, $datasource） | ✅ |
| 组件特有属性（prefix, suffix, rows, min, max 等） | ✅ |
| 数据源属性（datasource, mode, useCheckAll） | ✅ |
| 容器属性（children 嵌套） | ✅ |

## 测试示例

### DSL → Schema 测试示例
```typescript
const dsl: TInput[] = [
  {
    type: 'text',
    name: 'username',
    title: '用户名',
    span: 24,
    layout: 'vertical',
  },
];

const schema = transformDSLToSchema(dsl);
// 预期输出：
// {
//   "field_0_username": {
//     "type": "object",
//     "title": "用户名",
//     "x-decorator": "FormItem",
//     "x-component": "BusinessInput",
//     "x-component-props": { ... },
//     "x-decorator-props": { ... }
//   }
// }
```

### Schema/TreeNode → DSL 测试示例
```typescript
const tree: DesignNode = {
  id: 'root',
  componentName: 'Form',
  children: [
    {
      id: 'node1',
      componentName: 'BusinessInput',
      props: {
        name: 'username',
        title: '用户名',
        span: 24,
      },
    },
  ],
};

const dsl = transformTreeNodeToDSL(tree);
// 预期输出：
// [
//   {
//     "type": "text",
//     "name": "username",
//     "title": "用户名",
//     "span": 24
//   }
// ]
```

## 注意事项

1. **不支持的组件类型**：测试中包含对不支持组件类型的处理，会输出警告日志并跳过
2. **FormBlock 特殊处理**：FormBlock 作为容器组件，不生成 `x-decorator` 和 `x-decorator-props`
3. **嵌套支持**：FormBlock 支持无限嵌套，测试中包含了多层嵌套的验证
4. **属性优先级**：`x-component-props` 中的属性优先级高于 `x-decorator-props`

## 未来扩展

建议未来增加以下测试：
- [ ] 完整的 DSL → Schema → TreeNode → DSL 循环测试（需要 mock transformToTreeNode）
- [ ] 性能测试（大型表单的性能表现）
- [ ] 错误边界测试（非法输入的处理）
- [ ] 可视化回归测试（UI 层面的验证）
