## ADDED Requirements

### Requirement: Business 组件配置抽取到独立的 setting.ts 文件

所有 `Business*` 组件的配置 schema 应该位于各自组件目录下的 `setting.ts` 文件中，而不是集中在 `schemaFactory.ts` 中。

#### Scenario: BusinessInput 配置抽取
- **WHEN** 开发者需要修改 BusinessInput 的配置
- **THEN** 应该在 `materials/BusinessInput/setting.ts` 中找到并修改

#### Scenario: BusinessSelect 配置抽取
- **WHEN** 开发者需要修改 BusinessSelect 的配置
- **THEN** 应该在 `materials/BusinessSelect/setting.ts` 中找到并修改

#### Scenario: 其他组件配置抽取
- **WHEN** 开发者需要修改其他 Business 组件的配置
- **THEN** 应该在对应组件目录的 `setting.ts` 中找到并修改
