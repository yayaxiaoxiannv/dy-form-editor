## 1. Materials Refactoring

- [x] 1.1 Refactor `BusinessInput.Resource` in `packages/editor/src/materials/BusinessInput/index.tsx` to move `title` and `name` to the top level.
- [x] 1.2 Refactor `BusinessSelect.Resource` in `packages/editor/src/materials/BusinessSelect/index.tsx` to move `title` and `name` to the top level.
- [x] 1.3 Refactor `BusinessRadio.Resource` in `packages/editor/src/materials/BusinessRadio/index.tsx` to move `title` and `name` to the top level.
- [x] 1.4 Refactor `BusinessCheckbox.Resource` in `packages/editor/src/materials/BusinessCheckbox/index.tsx` to move `title` and `name` to the top level.
- [x] 1.5 Refactor `BusinessDate.Resource` in `packages/editor/src/materials/BusinessDate/index.tsx` to move `title` and `name` to the top level.
- [x] 1.6 Refactor `BusinessDateRange.Resource` in `packages/editor/src/materials/BusinessDateRange/index.tsx` to move `title` and `name` to the top level.
- [x] 1.7 Refactor `BusinessTable.Resource` in `packages/editor/src/materials/BusinessTable/index.tsx` to move `title` and `name` to the top level.
- [x] 1.8 Refactor `FormBlock.Resource` in `packages/editor/src/materials/FormBlock/index.tsx` to move `title` and `name` to the top level.

## 2. Preview Integration

- [x] 2.1 Import all `Business*` components and `FormBlock` in `packages/editor/src/components/PreviewWidget.tsx`.
- [x] 2.2 Add all custom components to the `components` object in `createSchemaField` in `PreviewWidget.tsx`.

## 3. Transformer Refinement

- [x] 3.1 Update `extractNodeToDSL` in `packages/editor/src/transformer/schema2dsl.ts` to prioritize `schemaNode.title` over `componentProps.title`.
- [x] 3.2 Update `extractNodeToDSL` in `packages/editor/src/transformer/schema2dsl.ts` to prioritize the node key (`nodeName`) as the DSL `name`.

## 4. Verification

- [x] 4.1 Update `packages/editor/src/transformer/__tests__/input.test.ts` to test the new standardized schema format.
- [x] 4.2 Verify `vitest` runs successfully for the updated transformer.
- [x] 4.3 Manually verify that custom components now render correctly in the editor's "Render Preview" modal.
