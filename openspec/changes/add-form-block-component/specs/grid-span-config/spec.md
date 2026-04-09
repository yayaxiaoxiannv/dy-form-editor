## ADDED Requirements

### Requirement: 子元素网格占位配置

子组件 SHALL 支持通过 `span` 属性配置在 FormBlock 网格中占据的栏数。该配置 SHALL：

1. 在子组件的 Behavior.designerProps.propsSchema 中定义 `span` 属性
2. 使用枚举类型，PC 端可选值为 [8, 12, 24]，默认值为 24
3. 在子组件的视图层通过 `gridColumn: span ${props.span}` 映射到 CSS Grid
4. 通过 CSS 媒体查询在移动端（≤768px）强制覆盖为 12 或 24 栏

#### Scenario: 子组件配置 span 为 8
- **WHEN** 用户在子组件属性面板中将 `span` 设置为 8
- **THEN** 该组件在 PC 端占据 8 栏（约 33.33% 宽度），样式为 `gridColumn: span 8`

#### Scenario: 子组件配置 span 为 12
- **WHEN** 用户在子组件属性面板中将 `span` 设置为 12
- **THEN** 该组件在 PC 端占据 12 栏（50% 宽度），样式为 `gridColumn: span 12`

#### Scenario: 子组件使用默认 span 值
- **WHEN** 用户未配置 `span` 属性
- **THEN** 该组件默认占据 24 栏（100% 全宽），样式为 `gridColumn: span 24`

#### Scenario: 移动端自动响应布局
- **WHEN** 浏览器窗口宽度 ≤ 768px
- **THEN** 通过 CSS 媒体查询，子组件的 `grid-column` 被覆盖为 `span 12` 或 `span 24`

#### Scenario: 一行显示三个 span 为 8 的组件
- **WHEN** FormBlock 内有三个子组件，span 均配置为 8
- **THEN** 在 PC 端三个组件并排显示，填满一行（8 + 8 + 8 = 24）

#### Scenario: 一行显示两个 span 为 12 的组件
- **WHEN** FormBlock 内有两个子组件，span 均配置为 12
- **THEN** 在 PC 端两个组件并排显示，填满一行（12 + 12 = 24）
