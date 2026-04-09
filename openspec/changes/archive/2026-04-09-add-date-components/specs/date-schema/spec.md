## ADDED Requirements

### Requirement: dateElementSchema 基础架构

系统 SHALL 提供 `dateElementSchema`（`src/materials/schemaFactory.ts`），定义日期类组件共享的配置 Schema。

#### Scenario: 继承 FormElement 基础属性
- **WHEN** 开发者导入 `dateElementSchema`
- **THEN** 可获得 `formElementSchema` 的全部属性（span、layout、title、name、placeholder、disabled、allowClear、hidden、classNames）

#### Scenario: picker 配置项
- **WHEN** 组件使用 `dateElementSchema`
- **THEN** SHALL 提供 `picker` 属性，支持日期（date）、月份（month）、周（week）、年份（year）四种选择器类型，默认为 date

#### Scenario: format 配置项
- **WHEN** 组件使用 `dateElementSchema`
- **THEN** SHALL 提供 `format` 属性，用于配置日期格式化字符串，默认为 `YYYY-MM-DD`

#### Scenario: $change 配置项
- **WHEN** 组件使用 `dateElementSchema`
- **THEN** SHALL 提供 `$change` 属性，用于配置 Change 事件标识

### Requirement: dateElementSchema 与 moment 集成

系统 SHALL 在组件内部使用 `moment` 库进行日期数据的序列化与反序列化。

#### Scenario: 反序列化（string -> moment）
- **WHEN** 组件接收引擎传入的 `value`（字符串格式）
- **THEN** SHALL 使用 `moment(value, format)` 转换为 moment 对象后传给 Antd DatePicker

#### Scenario: 序列化（moment -> string）
- **WHEN** Antd DatePicker 触发 `onChange` 事件
- **THEN** SHALL 从 moment 对象提取格式化字符串，传给引擎的 `onChange` 回调

#### Scenario: 空值处理
- **WHEN** `value` 为空字符串或 null
- **THEN** 传给 DatePicker 的 `value` 应为 null，组件显示为空
