## Why

当前表单编辑器的标准组件配置存在多个用户体验问题：字段命名不统一、静态选项数据配置缺乏动态交互、画布默认配置冗余、以及特定组件（BusinessCheckbox、BusinessTable）的配置和渲染逻辑不符合实际使用场景。

## What Changes

- **字段配置统一分组**：所有标准组件的配置面板将配置项按功能分组，包括「字段配置」、「列配置」、「静态选项数据」等
- **字段名重命名**：将配置面板中的「表单名」统一改名为「字段名」
- **静态选项数据动态交互**：支持动态增删的 list 交互方式，每个 Item 配置 label 和 value，Radio/Checkbox 组件可实时显示在画布上
- **画布清理**：移除默认画布上所有的配置
- **BusinessCheckbox 优化**：移除提示信息和搜索支持，「全选」按钮在画布上与名称同行右对齐
- **BusinessTable 优化**：添加显示边框配置，列配置修改后实时同步到画布

## Capabilities

### New Capabilities

- `config-grouping`: 配置面板的分组能力，支持「字段配置」、「列配置」、「静态选项数据」等分组展示
- `dynamic-datasource-list`: 静态选项数据的动态增删交互能力，支持可视化 list 操作
- `canvas-realtime-update`: 画布实时同步配置变更的能力，无需通过其他配置变动触发更新

### Modified Capabilities

- `business-checkbox`: BusinessCheckbox 组件配置和渲染逻辑调整
- `business-table`: BusinessTable 组件配置和渲染逻辑调整

## Impact

- **受影响组件**: `packages/editor/src/materials/` 下的所有标准组件
- **配置 Schema 变更**: `schemaFactory.ts` 中的配置结构需要调整
- **画布渲染逻辑**: 组件的画布渲染需要同步支持实时更新
- **Formily 集成**: 依赖 Formily 的 `ArrayItems` 和 `DataSourceSetter` 组件实现动态交互
