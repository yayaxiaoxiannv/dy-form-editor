## 1. Materials Reversion

- [ ] 1.1 Revert `BusinessInput.Behavior` and `BusinessInput.Resource` in `packages/editor/src/materials/BusinessInput/index.tsx`.
- [ ] 1.2 Revert `BusinessSelect.Behavior` and `BusinessSelect.Resource` in `packages/editor/src/materials/BusinessSelect/index.tsx`.
- [ ] 1.3 Revert `BusinessRadio.Behavior` and `BusinessRadio.Resource` in `packages/editor/src/materials/BusinessRadio/index.tsx`.
- [ ] 1.4 Revert `BusinessCheckbox.Behavior` and `BusinessCheckbox.Resource` in `packages/editor/src/materials/BusinessCheckbox/index.tsx`.
- [ ] 1.5 Revert `BusinessDate.Behavior` and `BusinessDate.Resource` in `packages/editor/src/materials/BusinessDate/index.tsx`.
- [ ] 1.6 Revert `BusinessDateRange.Behavior` and `BusinessDateRange.Resource` in `packages/editor/src/materials/BusinessDateRange/index.tsx`.
- [ ] 1.7 Revert `BusinessTable.Behavior` and `BusinessTable.Resource` in `packages/editor/src/materials/BusinessTable/index.tsx`.
- [ ] 1.8 Revert `FormBlock.Behavior` and `FormBlock.Resource` in `packages/editor/src/materials/FormBlock/index.tsx`.

## 2. Builder Cleanup

- [ ] 2.1 Remove the `CustomField` interceptor from `packages/editor/src/routes/builder.tsx`.
- [ ] 2.2 Re-register the standard `Field` in `ComponentTreeWidget` in `packages/editor/src/routes/builder.tsx`.

## 3. Transformer Enhancement

- [ ] 3.1 Update `extractNodeToDSL` in `packages/editor/src/transformer/schema2dsl.ts` to correctly handle designer-native schema nodes where attributes like `title` and `name` are at the top level.
- [ ] 3.2 Ensure the transformer handles both `x-component` and top-level component names from Designable.

## 4. Verification

- [ ] 4.1 Verify that the designer no longer errors when dragging business components.
- [ ] 4.2 Verify that exported schemas for `FormBlock` and `BusinessInput` contain the correct `title` and `name`.
- [ ] 4.3 Verify that the final business DSL is correctly extracted and flattened.
