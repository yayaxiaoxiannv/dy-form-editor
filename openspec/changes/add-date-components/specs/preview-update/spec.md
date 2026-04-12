## ADDED Requirements

### Requirement: 桌面端预览页面支持日期类表单展示

系统应当在桌面端预览页面中展示日期类表单组件的演示。

#### Scenario: 加载日期类表单预览页面
- **WHEN** 用户访问 `/preview` 路由
- **THEN** 页面显示日期选择、日期范围等日期类表单组件

#### Scenario: 导入日期 Mock 数据
- **WHEN** 预览页面加载时
- **THEN** 正确导入 `dateFormSchema`、`dateFormEvents`、`dateFormDefaultValues`

### Requirement: 移动端预览页面支持日期类表单展示

系统应当在移动端预览页面中展示日期类表单组件的演示。

#### Scenario: 加载移动端日期类表单预览页面
- **WHEN** 用户访问 `/mobile` 路由
- **THEN** 页面显示日期选择、日期范围等日期类表单组件

#### Scenario: 移动端样式适配
- **WHEN** 在移动设备上查看日期类表单
- **THEN** 组件使用移动端友好的样式和布局
