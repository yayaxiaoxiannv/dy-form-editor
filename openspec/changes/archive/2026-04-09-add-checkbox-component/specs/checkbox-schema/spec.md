## ADDED Requirements

### Requirement: checkboxSchema 基础架构

系统 SHALL 提供 `checkboxSchema`（`src/materials/schemaFactory.ts`），定义复选框组件的配置 Schema。

#### Scenario: 继承 FormElement 基础属性
- **WHEN** 开发者导入 `checkboxSchema`
- **THEN** 可获得 `formElementSchema` 的全部属性（span、layout、title、name、placeholder、disabled、allowClear、hidden、classNames）

#### Scenario: 继承选项类属性
- **WHEN** 开发者导入 `checkboxSchema`
- **THEN** 可获得 `optionSchema` 的属性（datasource、$datasource、$change），但不包含 `mode` 属性

#### Scenario: useCheckAll 配置项
- **WHEN** 组件使用 `checkboxSchema`
- **THEN** SHALL 提供 `useCheckAll` 属性，用于控制是否显示全选按钮，默认为 false

### Requirement: checkboxSchema 与 optionSchema 的关系

系统 SHALL 基于 `optionSchema` 派生 `checkboxSchema`，剔除 `mode` 属性。

#### Scenario: mode 属性剔除
- **WHEN** 定义 `checkboxSchema`
- **THEN** SHALL 从 `optionSchema` 中剔除 `mode` 属性，因为复选框天然是多选

#### Scenario: datasource 属性继承
- **WHEN** 组件使用 `checkboxSchema`
- **THEN** SHALL 继承 `datasource` 属性，使用 DataSourceSetter 配置选项数据
