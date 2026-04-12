## Context

By changing the `componentName` to `Field`, we inadvertently broke the direct link between the designer's AST nodes and the custom business components' `IBusinessInputProps`. The properties written by the `SettingsForm` (like `title` at the top level) were not correctly passed by the `Field` component to the `BusinessInput` component, resulting in a broken canvas rendering.

## Goals / Non-Goals

**Goals:**
- Restore `componentName` to the business name (e.g., `BusinessInput`) in `Resource` and `Behavior` for all materials.
- Fix the misaligned rendering in the designer's canvas.
- Ensure the property panel and components are correctly synchronized again.

**Non-Goals:**
- Reverting the `PreviewWidget` components registration (keep it to enable previewing).
- Reverting the `schema2dsl.ts` logic (keep it as it is already more robust).

## Decisions

- **Revert `componentName`**: Change the `componentName` back to its specific name (e.g., `BusinessInput`) for all custom business components.
- **Maintain Property Path**: Keep the attribute paths as defined in `schemaFactory.ts` (e.g., `basicGroup.properties.title`) and ensure that the components read them from the same path through the designer's props.
- **Preserve Transformation**: The `schema2dsl.ts` will continue to handle extracting attributes from `x-component-props` even if they are nested due to the designer's standard mapping behavior for custom components.

## Risks / Trade-offs

- **[Risk] Schema Standardisation**: The produced Formily Schema will continue to have `title` and `name` nested in `x-component-props`.
  - **Mitigation**: This is acceptable as the `schema2dsl.ts` transformer and the `PreviewWidget` are now robust enough to handle this "designer-native" format.
