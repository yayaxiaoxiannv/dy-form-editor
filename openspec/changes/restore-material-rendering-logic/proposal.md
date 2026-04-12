## Why

The recent move to standardize the material `componentName` to `Field` caused a regression where the designer's property panel and canvas rendering became misaligned. Attributes like `title` were no longer correctly passed to the custom components, and standard Formily decorators (like `FormItem`) were being rendered twice. We need to restore the "component-native" names (e.g., `BusinessInput`) in the designer's AST to fix the rendering while maintaining the improved transformer logic that can handle both standard and nested schema structures.

## What Changes

- **Revert `componentName`**: Change the `componentName` back to its specific business name (e.g., `BusinessInput`, `BusinessSelect`) in all 8 materials.
- **Revert `selector`**: Revert the `selector` in `createBehavior` to match the native component name.
- **Keep Preview Integration**: Maintain the `PreviewWidget` registration for business components as it enables successful rendering in the preview modal.
- **Keep Transformer Robustness**: Retain the `schema2dsl.ts` improvements as they are already capable of extracting attributes from both top-level and nested Formily structures.

## Capabilities

### Modified Capabilities
- `material-resource-standardization`: Reverting to native names in the designer to restore rendering alignment.
- `schema-to-dsl-transformer`: No changes needed as it's already robust.

## Impact

- `packages/editor/src/materials/*`: Reverting `componentName` and `selector` in all materials.
- `packages/editor/src/components/PreviewWidget.tsx`: No change (keeping registration).
- `packages/editor/src/transformer/schema2dsl.ts`: No change (keeping extraction logic).
