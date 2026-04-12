## Why

The current implementation of custom components in the designer produces non-standard Formily Schema. Key business attributes like `title` and `name` are buried inside `x-component-props`, making it impossible for Formily's engine to correctly identify them as field labels or field keys. Furthermore, the `PreviewWidget` lacks registration for these custom components, causing them to fail during rendering even if the schema were correct. This change fixes the structural mismatch and ensures a smooth "design-to-preview" flow.

## What Changes

- **Refactor Material Resources**: Move `title` and `name` from `props` to the top level in all `Business*` component `Resource` definitions.
- **Update PreviewWidget**: Register all `Business*` components and `FormBlock` in the `createSchemaField` components list in `PreviewWidget.tsx`.
- **Add Decorators**: Ensure custom components emit `"x-decorator": "FormItem"` where appropriate to support labels and standard Formily layout features.
- **Update Transformer**: Modify `schema2dsl.ts` to prioritize top-level `title` and schema node keys as the component name.

## Capabilities

### New Capabilities
- `material-resource-standardization`: Ensures all custom materials emit standard Formily-compliant schema fragments.
- `preview-component-registration`: Enables the `PreviewWidget` to render all custom business components.

### Modified Capabilities
- `schema-to-dsl-transformer`: Update the transformer to handle the new standardized schema structure.

## Impact

- `packages/editor/src/materials/*`: All custom component definitions.
- `packages/editor/src/components/PreviewWidget.tsx`: The rendering logic.
- `packages/editor/src/transformer/schema2dsl.ts`: The extraction logic.
