## ADDED Requirements

### Requirement: 配置面板分组展示
系统 SHALL 在配置面板中将配置项按功能分组展示，支持「字段配置」、「列配置」、「静态选项数据」等分组。

#### Scenario: 标准组件配置分组
- **WHEN** 用户在画布中选中一个标准组件（如 BusinessInput、BusinessRadio）
- **THEN** 右侧配置面板显示「字段配置」分组，包含字段名、显示名称、占据栏数、布局模式等基础配置

#### Scenario: 选项类组件分组
- **WHEN** 用户选中一个选项类组件（如 BusinessRadio、BusinessSelect）
- **THEN** 配置面板显示「字段配置」和「静态选项数据」两个分组

#### Scenario: 表格组件分组
- **WHEN** 用户选中 BusinessTable 组件
- **THEN** 配置面板显示「字段配置」和「列配置」两个分组

#### Scenario: 分组视觉区分
- **WHEN** 配置面板展示多个分组
- **THEN** 每个分组使用独立的视觉区域（如折叠面板、卡片）进行区分，分组标题清晰可见
