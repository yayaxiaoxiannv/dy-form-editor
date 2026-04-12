## Why

The current `FormBlock` implementation uses its native component name in the designer, which enables easy canvas rendering but results in an empty schema export because the Formily Transformer doesn't recognize the component. We need to move to a `Field`-based structure to support schema export while ensuring the canvas component still receives the necessary properties for rendering.

## What Changes

- **Change `componentName`**: Set the `componentName` to `Field` in `FormBlock.Resource` and `FormBlock.Behavior.selector`.
- **Add `x-component`**: Explicitly set `'x-component': 'FormBlock'` in the `Resource` and `Behavior`.
- **Duplicate Metadata**: Include `title` and `name` at both the top level (for export) and in `x-component-props` (for canvas rendering) in the `Resource` definition.
- **Update Component**: Modify the `FormBlock` component to read its `title` and `name` from the props it receives in the canvas.

## Capabilities

### New Capabilities
- `field-based-form-block`: A `FormBlock` component that uses the standard Formily `Field` structure in the designer.

## Impact

- `packages/editor/src/materials/FormBlock/index.tsx`: Component, Behavior, and Resource definitions.
