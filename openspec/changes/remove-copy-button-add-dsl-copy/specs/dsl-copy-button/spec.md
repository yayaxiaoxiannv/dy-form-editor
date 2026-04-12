## ADDED Requirements

### Requirement: DSL 弹窗复制按钮
系统 SHALL 在"查看业务 DSL"弹窗的标题栏提供复制按钮，支持一键复制弹窗中的 DSL 代码。

#### Scenario: 点击复制按钮
- **WHEN** 用户点击"查看业务 DSL"弹窗标题栏的复制 icon
- **THEN** 系统复制弹窗中显示的 DSL 代码到剪贴板，并显示成功提示

#### Scenario: 复制成功提示
- **WHEN** DSL 代码成功复制到剪贴板
- **THEN** 系统显示"DSL 已复制"或类似的成功后消息提示

### Requirement: 移除工具栏复制按钮
系统 SHALL 移除工具栏中的"复制代码"按钮及对应功能。

#### Scenario: 工具栏不显示复制按钮
- **WHEN** 用户查看编辑器工具栏
- **THEN** 工具栏中不显示"复制代码"按钮

#### Scenario: 无法通过工具栏触发复制
- **WHEN** 用户尝试在工具栏上查找复制功能
- **THEN** 系统不提供独立的复制按钮

## REMOVED Requirements

### Requirement: 工具栏复制 Schema 功能
**Reason**: 复制功能已整合到"查看业务 DSL"弹窗中，且复制目标从 Schema 改为 DSL 代码，更符合使用场景
**Migration**: 使用"查看业务 DSL"弹窗中的复制按钮复制 DSL 代码
