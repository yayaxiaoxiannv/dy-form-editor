## 1. FormBlock Refactoring

- [ ] 1.1 Update `FormBlock.Behavior.selector` in `packages/editor/src/materials/FormBlock/index.tsx` to match `Field` nodes with `x-component: 'FormBlock'`.
- [ ] 1.2 Update `FormBlock.Resource.elements` in `packages/editor/src/materials/FormBlock/index.tsx` to emit a `Field` component with standardized top-level attributes and duplicated metadata in `x-component-props`.
- [ ] 1.3 Add `x-reactions` to the `propsSchema` in `FormBlock.Behavior` to sync `title` and `name` changes between the top-level `Field` props and `x-component-props`.

## 2. Verification

- [ ] 2.1 Drag a `FormBlock` onto the canvas and verify its title is displayed correctly.
- [ ] 2.2 Open the "查看 Schema" modal and verify that the `properties` object now contains the `FormBlock` node with its `title`, `name`, and `x-designable-id`.
- [ ] 2.3 Verify that changing the title in the settings panel updates both the canvas and the exported schema.
