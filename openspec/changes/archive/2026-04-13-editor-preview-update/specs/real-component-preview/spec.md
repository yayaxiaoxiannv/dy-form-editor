## ADDED Requirements

### Requirement: 使用真实组件库进行表单预览
系统 SHALL 使用 `@dy-form/components` 中的 `DynamicForm` 和 `MobileDynamicForm` 组件进行表单预览，替代原有的 Formily 原生组件预览方式。

#### Scenario: PC 端预览模式
- **WHEN** 用户在预览弹窗中选择"PC 端"模式
- **THEN** 系统使用 `DynamicForm` 组件渲染表单，全宽展示

#### Scenario: 移动端预览模式
- **WHEN** 用户在预览弹窗中选择"移动端"模式
- **THEN** 系统使用 `MobileDynamicForm` 组件渲染表单，缩小宽度并居中显示

#### Scenario: 视口模式切换
- **WHEN** 用户在预览弹窗中切换 PC 端/移动端模式
- **THEN** 系统保持表单数据不变，仅切换渲染组件和布局样式

### Requirement: 预览弹窗尺寸优化
系统 SHALL 将预览弹窗宽度从 800px 调整为 1200px，以提供更充裕的表单展示空间。

#### Scenario: 打开预览弹窗
- **WHEN** 用户点击工具栏中的"渲染预览"按钮
- **THEN** 系统打开宽度为 1200px 的预览弹窗

### Requirement: 移除查看 Schema 功能
系统 SHALL 移除工具栏中的"查看 Schema"按钮及对应的弹窗功能。

#### Scenario: 工具栏不包含查看 Schema 按钮
- **WHEN** 用户查看编辑器工具栏
- **THEN** 工具栏中不显示"查看 Schema"按钮

#### Scenario: 无法通过界面触发 Schema 查看
- **WHEN** 用户尝试在界面上查找查看 Schema 的功能
- **THEN** 系统不提供查看原始 Formily Schema 的界面入口

### Requirement: 保留查看业务 DSL 功能
系统 SHALL 保留工具栏中的"查看业务 DSL"按钮及对应功能，供开发者调试使用。

#### Scenario: 查看业务 DSL
- **WHEN** 用户点击"查看业务 DSL"按钮
- **THEN** 系统打开弹窗显示转换后的业务 DSL 代码

### Requirement: 移动端预览卡片式布局
系统 SHALL 在移动端预览模式下采用卡片式布局，模拟真实移动端的展示效果。

#### Scenario: 移动端预览样式
- **WHEN** 预览模式为移动端
- **THEN** 表单容器采用白色卡片样式，带圆角和阴影，背景为灰色
