## Why

The attempt to standardize components using Formily's `Field` structure in the designer caused structural conflicts (`findSourceBehavior` error) and resulted in unintended nesting in the exported schema. We need to revert all custom components to their native designer names and props to restore stability while updating the transformer logic to extract business DSL directly from these designer-native structures.

## What Changes

- **Revert Materials**: Restore `componentName` to business names (e.g., `BusinessInput`) and move properties back to the top-level `props` for all 8 business components.
- **Clean Builder**: Remove the `CustomField` interceptor from `builder.tsx` as it's no longer needed for native components.
- **Enhance Transformer**: Update `schema2dsl.ts` to correctly extract `title`, `name`, and other metadata from the "native-designer" schema structure where attributes are at the top level of the schema node.
- **Fix Metadata Loss**: Ensure the exported business DSL has no extra nesting and accurately reflects the designer state.

## Capabilities

### Modified Capabilities
- `material-standardization`: Reverting to a native designer structure for stability and correct rendering.
- `schema-to-dsl-transformer`: Enhanced to support extracting business DSL from designer-native schema output.

## Impact

- `packages/editor/src/materials/*`: Reverting all business components.
- `packages/editor/src/routes/builder.tsx`: Removing `CustomField`.
- `packages/editor/src/transformer/schema2dsl.ts`: Updating extraction logic.
