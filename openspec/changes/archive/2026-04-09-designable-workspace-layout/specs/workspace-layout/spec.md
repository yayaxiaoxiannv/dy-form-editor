## ADDED Requirements

### Requirement: 三栏式工作区布局
系统 SHALL 实现标准 IDE 三栏布局：左侧物料/大纲区、中间画布区、右侧属性面板区。

#### Scenario: 布局渲染
- **WHEN** 用户访问 `/builder` 路由
- **THEN** 页面显示三栏布局，各区域高度占满 viewport (100vh)

### Requirement: 左侧面板多 Tab 切换
系统 SHALL 在左侧面板提供多 Tab 切换功能，支持"组件库"和"大纲树"两个标签页。

#### Scenario: Tab 切换
- **WHEN** 用户点击左侧面板不同 Tab 标题
- **THEN** 面板内容切换到对应标签页，保持面板展开状态

### Requirement: 面板折叠/展开状态管理
系统 SHALL 支持左右两侧面板的折叠/展开操作，并维护状态。

#### Scenario: 面板折叠
- **WHEN** 用户点击面板折叠按钮
- **THEN** 面板收起，仅显示图标栏，画布区自动扩展占用释放空间

#### Scenario: 面板展开
- **WHEN** 用户点击已折叠面板的图标
- **THEN** 面板展开，恢复之前的宽度和内容

### Requirement: 响应式布局收缩
系统 SHALL 支持 Flex 响应式收缩，当画布区宽度不足时自动调整。

#### Scenario: 窗口缩放
- **WHEN** 浏览器窗口宽度缩小
- **THEN** 三栏布局自动调整，画布区保持最小可用宽度
