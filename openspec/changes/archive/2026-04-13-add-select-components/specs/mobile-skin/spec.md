## ADDED Requirements

### Requirement: 移动端 Select 组件样式

系统应当为移动端 Select 组件提供适配样式。

#### Scenario: 单选下拉框移动端显示
- **WHEN** 用户在移动端查看单选下拉框
- **THEN** 下拉框使用移动端友好的尺寸和间距，边框圆角为 6px

#### Scenario: 多选下拉框移动端显示
- **WHEN** 用户在移动端查看多选下拉框
- **THEN** 选中的标签以紧凑方式显示，易于删除

#### Scenario: 搜索功能移动端适配
- **WHEN** 用户在移动端使用搜索功能
- **THEN** 搜索输入框高度适中，下拉选项易于点击

### Requirement: 移动端 Radio 组件样式

系统应当为移动端 Radio 组件提供适配样式。

#### Scenario: 单选组移动端显示
- **WHEN** 用户在移动端查看单选组
- **THEN** 选项垂直排列，每个选项有足够的点击区域（最小 44px 高度）

#### Scenario: 选中状态视觉反馈
- **WHEN** 用户选择某个单选选项
- **THEN** 选中状态有明显的视觉反馈（颜色、边框等）

### Requirement: 移动端 Checkbox 组件样式

系统应当为移动端 Checkbox 组件提供适配样式。

#### Scenario: 多选框组移动端显示
- **WHEN** 用户在移动端查看多选框组
- **THEN** 选项垂直排列，复选框尺寸适合手指点击

#### Scenario: 全选功能移动端显示
- **WHEN** `useCheckAll` 为 `true` 时
- **THEN** 全选复选框位于选项顶部，有明显的视觉区分

### Requirement: 移动端皮肤文件组织

系统应当将移动端皮肤样式组织为独立文件并混入主样式文件。

#### Scenario: 创建 select.mobile.less 文件
- **WHEN** 开发者创建 `packages/form-components/src/styles/select.mobile.less`
- **THEN** 文件作用域为 `.mobile_dy_form`，包含 Select、Radio、Checkbox 的移动端样式

#### Scenario: 混入 mobile.less
- **WHEN** 开发者编辑 `packages/form-components/src/styles/mobile.less`
- **THEN** 通过 `@import './select.mobile.less'` 引入新样式文件

### Requirement: 移动端样式设计语言

系统应当遵循 shadcn/ui 风格设计移动端皮肤。

#### Scenario: 使用锌色 (Zinc) 色系
- **WHEN** 定义文字颜色和边框颜色
- **THEN** 使用 zinc-900 (#18181b)、zinc-800 (#27272a)、zinc-200 (#e4e4e7) 等色值

#### Scenario: 使用蓝色作为强调色
- **WHEN** 定义选中状态和焦点状态
- **THEN** 使用 blue-500 (#3b82f6) 作为强调色

#### Scenario: 圆角和过渡效果
- **WHEN** 定义组件圆角和交互效果
- **THEN** 使用 6px 圆角和 0.15s ease 过渡动画
