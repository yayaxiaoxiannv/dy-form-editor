## ADDED Requirements

### Requirement: DInput 文本输入组件
系统 SHALL 实现单行文本输入组件 `DInput`，基于 Ant Design V4 的 `Input` 组件封装。

#### Scenario: 基础渲染
- **WHEN** schema 为 `{ type: 'text', name: 'username', title: '用户名' }`
- **THEN** 系统 SHALL 渲染一个单行文本输入框

#### Scenario: 显示占位符
- **WHEN** schema 设置 `placeholder: '请输入用户名'`
- **THEN** 系统 SHALL 在输入框为空时显示占位符文字

#### Scenario: 禁用状态
- **WHEN** schema 设置 `disabled: true`
- **THEN** 系统 SHALL 禁用输入框，用户无法编辑

#### Scenario: 允许清除
- **WHEN** schema 设置 `allowClear: true`
- **THEN** 系统 SHALL 在输入框右侧显示清除按钮，点击后清空值

#### Scenario: 前缀和后缀
- **WHEN** schema 设置 `prefix: '¥'` 或 `suffix: '元'`
- **THEN** 系统 SHALL 在输入框内部左侧/右侧显示前缀/后缀内容

#### Scenario: 触发联动事件
- **WHEN** schema 设置 `$change: 'updateName'` 且用户输入文字
- **THEN** 系统 SHALL 在每次值变更时调用 `events.updateName` 函数

### Requirement: DNumberInput 数字输入组件
系统 SHALL 实现数字输入组件 `DNumberInput`，支持 `min` 和 `max` 限制。

#### Scenario: 基础渲染
- **WHEN** schema 为 `{ type: 'number', name: 'age', title: '年龄' }`
- **THEN** 系统 SHALL 渲染一个数字输入框

#### Scenario: 最小值限制
- **WHEN** schema 设置 `min: 0` 且用户尝试输入负数
- **THEN** 系统 SHALL 阻止提交或自动修正为最小值

#### Scenario: 最大值限制
- **WHEN** schema 设置 `max: 100` 且用户输入超过 100 的值
- **THEN** 系统 SHALL 阻止提交或显示验证错误

### Requirement: DTextArea 多行文本组件
系统 SHALL 实现多行文本输入组件 `DTextArea`，基于 Ant Design V4 的 `Input.TextArea` 封装。

#### Scenario: 基础渲染
- **WHEN** schema 为 `{ type: 'textArea', name: 'description', title: '描述' }`
- **THEN** 系统 SHALL 渲染一个多行文本域

#### Scenario: 自定义行数
- **WHEN** schema 设置 `rows: 5`
- **THEN** 系统 SHALL 渲染一个默认显示 5 行的文本域

#### Scenario: 自动高度调整
- **WHEN** 用户输入多行文字
- **THEN** 系统 SHALL 显示垂直滚动条（如内容超过 rows 定义的高度）

### Requirement: 通用属性支持
所有文本类组件 SHALL 支持 `FormElement` 基类定义的通用属性。

#### Scenario: 必填校验
- **WHEN** schema 设置 `rules: [{ required: true, message: '必填项' }]`
- **THEN** 系统 SHALL 在提交时校验字段非空

#### Scenario: 正则校验
- **WHEN** schema 设置 `rules: [{ pattern: /^[a-z]+$/, message: '仅限小写字母' }]`
- **THEN** 系统 SHALL 使用正则表达式校验输入格式

#### Scenario: 隐藏字段
- **WHEN** schema 设置 `hidden: true`
- **THEN** 系统 SHALL 不渲染该字段的 DOM，但保留其表单状态
