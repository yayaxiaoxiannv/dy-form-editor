## Context

The Formily Transformer's `transformToSchema` works well for standard components but produces suboptimal and sometimes broken structures for custom designer-native components. By reverting to the native designer names and structure, we restore the 1:1 mapping between the AST and the canvas components. The transformer `schema2dsl.ts` will then bridge the gap to the simplified business DSL.

## Goals / Non-Goals

**Goals:**
- Eliminate `Uncaught TypeError` in the designer by restoring native `componentName`.
- Fix the issue where exported schemas were incorrectly nested or missing properties.
- Ensure the exported business DSL has a clean, flattened structure.

## Decisions

- **Restore `componentName`**: Use the specific business name (e.g., `BusinessInput`) in `Behavior` and `Resource` for all business components.
- **Maintain Metadata at Top Level**: In the designer's AST and exported schema, attributes like `title` and `name` will be directly at the top level of the schema node (this is how Designable exports custom components).
- **Refined Transformer**: The `schema2dsl.ts` will be updated to prioritize attributes from the top level of the schema node, which is where Designable places them for custom components.
- **Preview Registration**: Keep business components registered in `PreviewWidget` as they will still work if the schema correctly points to their name.

## Risks / Trade-offs

- **[Risk] Schema Diversity**: We will have some components as standard Formily `Field` nodes (like `Input`) and others as custom nodes (like `BusinessInput`).
  - **Mitigation**: The `schema2dsl.ts` will handle this diversity by checking both the `x-component` attribute and the node's name.
