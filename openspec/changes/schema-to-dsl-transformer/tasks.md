## 1. Setup

- [x] 1.1 Add `test` script to root `package.json` to run `vitest`
- [x] 1.2 Create `packages/editor/src/transformer` directory
- [x] 1.3 Create `packages/editor/src/transformer/__tests__` directory for unit tests

## 2. Core Implementation

- [x] 2.1 Implement `packages/editor/src/transformer/registry.ts` with `TYPE_TO_COMPONENT` and `COMPONENT_TO_TYPE`
- [x] 2.2 Implement `packages/editor/src/transformer/schema2dsl.ts` with `extractNodeToDSL` and `transformSchemaToDSL`
- [x] 2.3 Implement the `baseElement` extraction logic in `schema2dsl.ts`
- [x] 2.4 Implement `BusinessInput` (text) specific extraction logic in `schema2dsl.ts`

## 3. Testing

- [x] 3.1 Create `packages/editor/src/transformer/__tests__/input.test.ts` for testing `BusinessInput` transformation
- [x] 3.2 Verify `vitest` runs successfully on the new test file

## 4. UI Integration

- [x] 4.1 Update `packages/editor/src/components/SchemaToolbar.tsx` to include "View Business DSL" functionality
- [x] 4.2 Verify the "View Business DSL" modal displays the transformed DSL correctly in the editor
