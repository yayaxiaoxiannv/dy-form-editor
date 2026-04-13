## ADDED Requirements

### Requirement: 预览服务实现 DPersonSelect 渲染组件

系统 SHALL 在 `@dy-form/components` 的桌面端预览服务中实现 DPersonSelect 组件，用于渲染 TPersonSelect 类型的表单 Schema。组件 SHALL 基于 Ant Design Select 组件封装。

#### Scenario: 渲染单选模式人员选择器
- **WHEN** TPersonSelect 的 mode 为 single 或未设置
- **THEN** DPersonSelect SHALL 渲染为单选下拉选择器

#### Scenario: 渲染多选模式人员选择器
- **WHEN** TPersonSelect 的 mode 为 multiple
- **THEN** DPersonSelect SHALL 渲染为多选下拉选择器（显示已选项标签）

#### Scenario: 加载远程人员数据
- **WHEN** TPersonSelect 的 $datasource 为 'GET_PERSONS' 且提供了 dataSourceFetcher
- **THEN** DPersonSelect SHALL 调用数据源加载函数获取人员列表

#### Scenario: 使用部门编码加载数据
- **WHEN** TPersonSelect 包含 deps 属性
- **THEN** DPersonSelect SHALL 使用部门编码作为参数加载对应部门的人员数据

### Requirement: 注册 DPersonSelect 渲染器

系统 SHALL 在 `packages/form-components/src/desktop/registry.ts` 中注册 TPersonSelect 类型的渲染器。

#### Scenario: 类型映射
- **WHEN** 表单 Schema 的 type 为 personSelect
- **THEN** FormTypeRender SHALL 使用 DPersonSelect 组件进行渲染

#### Scenario: 导出组件
- **WHEN** 从 @dy-form/components 导入
- **THEN** DPersonSelect SHALL 被正确导出，供外部使用
