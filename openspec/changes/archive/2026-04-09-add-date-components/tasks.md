## 1. 安装依赖

- [x] 1.1 安装 `antd` 依赖 (`pnpm add antd`)
- [x] 1.2 安装 `moment` 依赖 (`pnpm add moment`)

## 2. 扩展 Schema Factory

- [x] 2.1 在 `schemaFactory.ts` 中添加 `dateElementSchema` 定义
- [x] 2.2 实现 `picker` 配置项（日期/月份/周/年份）
- [x] 2.3 实现 `format` 配置项（日期格式化）
- [x] 2.4 实现 `$change` 配置项

## 3. BusinessDate 组件实现

- [x] 3.1 创建 `packages/editor/src/materials/BusinessDate/` 目录
- [x] 3.2 复制 `BusinessInput/styles.css` 到 `BusinessDate/styles.css`
- [x] 3.3 实现 `BusinessDate/index.tsx` 视图层（string <-> moment 转换）
- [x] 3.4 实现 `BusinessDate.Behavior`（使用 dateElementSchema）
- [x] 3.5 实现 `BusinessDate.Resource`（默认配置）

## 4. BusinessDateRange 组件实现

- [x] 4.1 创建 `packages/editor/src/materials/BusinessDateRange/` 目录
- [x] 4.2 复制 `BusinessInput/styles.css` 到 `BusinessDateRange/styles.css`
- [x] 4.3 实现 `BusinessDateRange/index.tsx` 视图层（[string, string] <-> [moment, moment] 转换）
- [x] 4.4 实现 `BusinessDateRange.Behavior`（使用 dateElementSchema）
- [x] 4.5 实现 `BusinessDateRange.Resource`（默认配置）

## 5. 注册组件到编辑器

- [x] 5.1 在 `builder.tsx` 中导入 BusinessDate 和 BusinessDateRange
- [x] 5.2 在左侧物料区"标准字段"分组添加两个新组件
- [x] 5.3 在 `ComponentTreeWidget.components` 中注册两个组件
- [x] 5.4 验证属性面板正确显示配置项

## 6. 验证与测试

- [x] 6.1 运行 TypeScript 编译检查 (`pnpm build`)
- [x] 6.2 运行 ESLint 检查 (`pnpm lint`)
- [x] 6.3 验证 BusinessDate 日期选择功能
- [x] 6.4 验证 BusinessDate picker 类型配置（date/month/week/year）
- [x] 6.5 验证 BusinessDate format 格式化配置
- [x] 6.6 验证 BusinessDateRange 日期范围选择功能
- [x] 6.7 验证 BusinessDateRange placeholder 逗号分割
- [x] 6.8 验证 string/moment 双向转换正确性
