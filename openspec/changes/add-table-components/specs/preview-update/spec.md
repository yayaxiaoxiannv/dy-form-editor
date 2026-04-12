## ADDED Requirements

### Requirement: 桌面端预览页面支持表格类表单展示

系统应当在桌面端预览页面中展示表格类表单组件的演示。

#### Scenario: 加载表格类表单预览页面
- **WHEN** 用户访问 `/preview` 路由
- **THEN** 页面显示基础表格、可编辑表格、远程数据源表格等演示

#### Scenario: 导入表格 Mock 数据
- **WHEN** 预览页面加载时
- **THEN** 正确导入 `tableFormSchema`、`tableFormEvents`、`tableFormDataSources`

### Requirement: 移动端预览页面支持表格类表单展示

系统应当在移动端预览页面中展示卡片式表格组件的演示。

#### Scenario: 加载移动端表格类表单预览页面
- **WHEN** 用户访问 `/mobile` 路由
- **THEN** 页面显示卡片式表格组件

#### Scenario: 移动端卡片布局
- **WHEN** 在移动设备上查看表格类表单
- **THEN** 使用卡片布局而非表格布局
