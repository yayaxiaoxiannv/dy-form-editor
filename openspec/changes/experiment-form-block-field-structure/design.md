## Context

The Formily Transformer expects standard `Field` components to be used in the designer's AST. If we use custom component names, they are ignored during export. By using `componentName: 'Field'`, we can support the export, but the settings panel and the component rendering on the canvas must be synchronized.

## Goals / Non-Goals

**Goals:**
- Fix `FormBlock` metadata loss in schema export.
- Ensure `FormBlock` still renders correctly on the canvas.
- Maintain the settings panel's ability to edit `FormBlock` attributes.

## Decisions

- **Resource Definition**: The `Resource` will generate a `Field` element with `'x-component': 'FormBlock'`. Metadata (`title`, `name`) will be included at the top level of the props (for export) and inside `x-component-props` (for the canvas component).
- **Behavior Selector**: Update the `selector` to match a `Field` component with `'x-component': 'FormBlock'`.
- **Property Access**: The `FormBlock` React component will read its attributes from the props it receives (which are `x-component-props` when rendered via `Field`).

## Risks / Trade-offs

- **[Risk] Sync Overhead**: If the user changes the title in the settings panel, it might only update the top-level `title` on the `Field` node, potentially leaving the canvas component (reading from `x-component-props`) out of sync.
  - **Mitigation**: We might need to use `x-reactions` in the `Behavior.propsSchema` to sync changes between the top-level attributes and `x-component-props`.
