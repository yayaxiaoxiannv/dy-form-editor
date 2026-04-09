## ADDED Requirements

### Requirement: 视口 DOM 事件接管
系统 SHALL 通过 ViewportPanel 接管画布区域的 DOM 事件，包括鼠标和触摸事件。

#### Scenario: 事件捕获
- **WHEN** 用户在画布区域移动鼠标
- **THEN** ViewportPanel 捕获鼠标坐标事件并传递给引擎

### Requirement: 拖拽碰撞检测
系统 SHALL 在拖拽过程中计算拖拽元素与画布中现有元素的碰撞体积。

#### Scenario: 碰撞检测
- **WHEN** 用户拖拽组件进入画布区域
- **THEN** 系统计算拖拽元素与目标位置的碰撞关系

### Requirement: 插入提示线绘制
系统 SHALL 在拖拽过程中绘制插入提示线，指示组件释放后的位置。

#### Scenario: 提示线显示
- **WHEN** 用户拖拽组件到画布中某元素附近
- **THEN** 显示插入提示线（上/下/左/右），指示组件将插入的位置

### Requirement: 越界处理
系统 SHALL 处理拖拽元素越出画布边界的情况。

#### Scenario: 越界检测
- **WHEN** 用户拖拽组件超出画布边界
- **THEN** 系统阻止继续拖拽或显示不可放置提示
