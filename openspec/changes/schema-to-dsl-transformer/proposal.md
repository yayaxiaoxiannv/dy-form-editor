## Why

The current editor exports Formily's complex and verbose Schema, which contains design-time metadata (e.g., `x-designable-id`, complex nesting) that is unnecessary for business logic or downstream systems. We need a way to transform this "Engine Schema" into a simplified, business-oriented "DSL" (Domain Specific Language) defined in our `form-type.d.ts`. This reduces information entropy, ensures a stable business contract, and simplifies form rendering in production environments.

## What Changes

- **New Transformer Module**: Create a new module in `packages/editor/src/transformer` to handle Schema-to-DSL transformation.
- **Component Registry**: Implement a bidirectional mapping dictionary between Formily component names and business DSL types.
- **Schema-to-DSL Extractor**: Implement logic to traverse Formily Schema and flatten properties into the simplified business DSL.
- **Unit Testing Framework**: Establish a testing workflow for each component transformation to ensure reliability.
- **UI Integration**: Update `SchemaToolbar` in the editor to provide a "View Business DSL" option alongside the existing Formily Schema view.

## Capabilities

### New Capabilities
- `schema-to-dsl-transformer`: A core utility to convert Formily Schema JSON into the simplified business DSL defined in `form-type.d.ts`.
- `transformer-registry`: A centralized registry mapping Formily material components (e.g., `BusinessInput`) to business types (e.g., `text`).
- `transformer-unit-tests`: A comprehensive test suite for verifying the transformation logic of individual form components.

### Modified Capabilities
- `schema-toolbar-export`: Update the toolbar to support exporting the simplified business DSL.

## Impact

- `packages/editor`: New `transformer` directory and modifications to `SchemaToolbar.tsx`.
- `packages/form-components`: Reference to `form-type.d.ts` for type safety in the transformer.
- Build/Test Process: New unit tests will be added and should be integrated into the test runner.
