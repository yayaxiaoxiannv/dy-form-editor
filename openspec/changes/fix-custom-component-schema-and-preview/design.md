## Context

The current `Resource` definition for custom components (e.g., `BusinessInput`) is:
```typescript
{
  componentName: 'BusinessInput',
  props: { title: '...', name: '...' }
}
```
This forces attributes into `x-component-props`. We need to use the more standard Formily structure:
```typescript
{
  componentName: 'Field',
  props: {
    type: 'string',
    title: '...',
    name: '...',
    'x-decorator': 'FormItem',
    'x-component': 'BusinessInput',
    'x-component-props': { ... }
  }
}
```

## Goals / Non-Goals

**Goals:**
- Move `title` and `name` from nested `props` to top-level `Field` props in `Resource` definitions.
- Add `x-decorator: "FormItem"` to all custom components except `FormBlock`.
- Register all `Business*` components in `PreviewWidget`.
- Update the transformer to handle the standard schema structure.

**Non-Goals:**
- Redesigning the `FormBlock` layout (currently using CSS grid, not standard Formily grid).
- Changing the `form-type.d.ts` business DSL.

## Decisions

- **Resource Structure**: Use `Field` (from `@designable/formily-antd`) as the base for all business component resources. This ensures they generate standard Formily field structures.
- **Preview Integration**: Import business components from `../materials` and add them to the `components` object in `PreviewWidget`.
- **Transformer Refinement**: Update `extractNodeToDSL` to use `schemaNode.title` and the node key (`nodeName`) as the primary sources of truth, falling back to `x-component-props` for backward compatibility during the transition.

## Risks / Trade-offs

- **[Risk] Existing Saved Schemas**: Users who have saved the current non-standard schema will find that the new transformer might miss their `title`/`name`.
  - **Mitigation**: Add a fallback in the transformer to check `x-component-props` if top-level attributes are missing.
- **[Risk] Preview Rendering Complexity**: Some custom components might rely on specific AntD global styles that are missing in the preview environment.
  - **Mitigation**: Ensure all necessary CSS is imported in `PreviewWidget`.
