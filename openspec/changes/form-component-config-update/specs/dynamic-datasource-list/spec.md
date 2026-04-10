## ADDED Requirements

### Requirement: 静态选项数据动态增删
系统 SHALL 支持以动态 list 的方式配置静态选项数据，用户可以直观地增加、删除、编辑选项。

#### Scenario: 添加新选项
- **WHEN** 用户点击「添加选项」按钮
- **THEN** 在列表末尾添加一个新的选项项，包含 label 和 value 输入框

#### Scenario: 删除选项
- **WHEN** 用户点击某个选项的删除按钮
- **THEN** 该选项从列表中移除，画布上对应的选项实时更新

#### Scenario: 编辑选项 label 和 value
- **WHEN** 用户在选项的 label 或 value 输入框中输入内容
- **THEN** 配置实时保存，画布上的选项文本和提交值同步更新

#### Scenario: 选项视觉区分
- **WHEN** 展示多个选项
- **THEN** 每个选项使用独立的卡片或区域进行视觉区分，边界清晰

#### Scenario: 画布实时预览
- **WHEN** 用户修改静态选项数据（增删或编辑）
- **THEN** 画布上的 Radio/Checkbox 组件实时显示更新后的选项列表
