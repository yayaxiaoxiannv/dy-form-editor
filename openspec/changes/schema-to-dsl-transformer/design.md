## Context

The editor currently lacks a direct path to export a simplified business DSL. Users can only see the raw Formily Schema, which is too complex for many business use cases. This design introduces a transformation layer to bridge the gap between Formily's internal representation and our standard business DSL.

## Goals / Non-Goals

**Goals:**
- Implement a robust `Schema -> DSL` transformer.
- Support core components: `text`, `number`, `textArea`, `select`, `radio`, `checkbox`, `date`, `dateRange`, `table`.
- Ensure type safety using `packages/form-components/src/form-type.d.ts`.
- Establish a test-driven development (TDD) pattern for component transformers.

**Non-Goals:**
- Implementing `DSL -> Schema` (hydration) in this phase.
- Handling complex Formily logic like `reactions` or custom `validator` functions (kept for future phases).
- Supporting 100% of Formily's properties (only business-relevant properties will be extracted).

## Decisions

- **Placement**: The transformer will reside in `packages/editor/src/transformer` as it is primarily a designer-side export utility.
- **Bi-directional Mapping**: A `registry.ts` will hold the `TYPE_TO_COMPONENT` and `COMPONENT_TO_TYPE` maps to decouple the business type from the material component name.
- **Recursive Extraction**: The transformer will handle nested structures (like `properties` in Formily and `columns` in `TTable`) recursively.
- **Testing Strategy**: Use `vitest` for unit tests. Each component will have its own test file (e.g., `text.test.ts`) with mock Formily Schema inputs.
- **Shared Base logic**: A `baseElement` extractor will handle properties common to all `FormElement` types (title, name, span, layout, etc.).

## Risks / Trade-offs

- **[Risk] Schema Versioning**: If Formily or Designable changes their schema structure, the transformer might break.
  - **Mitigation**: Comprehensive unit tests with representative mock data will catch regressions early.
- **[Risk] Property Collision**: `x-component-props` might contain properties that conflict with our DSL.
  - **Mitigation**: Explicit mapping of properties instead of spreading `x-component-props` blindly.
- **[Risk] Complexity of Table**: Nested tables or complex column configurations might be tricky.
  - **Mitigation**: Dedicate specific design and testing efforts to the `table` component.
