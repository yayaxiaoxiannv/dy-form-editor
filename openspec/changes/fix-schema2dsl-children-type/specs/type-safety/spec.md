## ADDED Requirements

### Requirement: schema2dsl 中的 children 类型必须与 @dy-form/components 包中的类型定义对齐

`schema2dsl.ts` 中 `formBlock` 类型的 `children` 数组必须使用 `@dy-form/components` 包中定义的明确类型，而非 `any[]`。

#### Scenario: TypeScript 编译时类型检查
- **WHEN** 代码中使用 `any[]` 声明 `children` 数组
- **THEN** 应被订正为 `TFormBlock['children']` 或等价的明确类型定义

#### Scenario: 子节点类型验证
- **WHEN** `extractTreeNodeToDSL` 函数处理 `formBlock` 的子节点
- **THEN** 子节点的类型应被正确推断和验证，与 `TFormBlock` 接口定义一致

#### Scenario: 编译时发现类型不匹配
- **WHEN** 表单配置与 `@dy-form/components` 中的类型定义不一致
- **THEN** TypeScript 编译器应报告类型错误，而非在运行时才发现问题
