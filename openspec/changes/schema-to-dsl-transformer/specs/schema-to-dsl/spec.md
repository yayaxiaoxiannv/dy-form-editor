## ADDED Requirements

### Requirement: Bidirectional Component Mapping
The system SHALL maintain a bidirectional mapping between Formily material component names (e.g., `BusinessInput`) and business DSL types (e.g., `text`).

#### Scenario: Successful component name to DSL type lookup
- **WHEN** the transformer encounters a component named `BusinessInput`
- **THEN** it SHALL map it to the DSL type `text`

#### Scenario: Successful DSL type to component name lookup
- **WHEN** the system needs to find the material component for the DSL type `text`
- **THEN** it SHALL return `BusinessInput`

### Requirement: Formily Schema to DSL Transformation
The system SHALL transform a Formily Schema JSON into a list of business DSL elements as defined in `form-type.d.ts`.

#### Scenario: Transform a basic text input
- **WHEN** a Formily Schema node with `x-component: "BusinessInput"` and `title: "User Name"` is provided
- **THEN** the transformer SHALL produce a `TInput` object with `type: "text"` and `title: "User Name"`

#### Scenario: Extract layout properties
- **WHEN** a Formily Schema node has `x-component-props: { span: 12, layout: "vertical" }`
- **THEN** the resulting DSL element SHALL include `span: 12` and `layout: "vertical"`

#### Scenario: Handle component-specific properties (Text)
- **WHEN** a `BusinessInput` schema has `x-component-props: { prefix: "¥", suffix: "RMB" }`
- **THEN** the resulting `TInput` SHALL include `prefix: "¥"` and `suffix: "RMB"`

### Requirement: Recursive Transformation for Complex Components
The system SHALL recursively transform nested structures like tables and containers.

#### Scenario: Transform a table with columns
- **WHEN** a `BusinessTable` schema has a `columns` property in its `x-component-props`
- **THEN** the transformer SHALL recursively transform each column schema into a `TTableColumn` object

### Requirement: Unit Testing for Transformations
The system SHALL include unit tests for each supported component transformation to ensure correctness and prevent regressions.

#### Scenario: Run unit tests for BusinessInput
- **WHEN** the unit tests for the transformer are executed
- **THEN** the tests for `BusinessInput` SHALL verify that all mapped properties (title, name, span, layout, prefix, suffix) are correctly transformed from the mock Formily Schema
