## 1. 依赖和基础设施

- [ ] 1.1 安装 `lodash-es` 到根工作区：`pnpm add lodash-es @types/lodash-es`
- [ ] 1.2 创建桌面端目录结构：`src/desktop/components/`
- [ ] 1.3 创建样式文件：`src/styles/desktop.less`（作用域：`.desktop_dy_form`）
- [ ] 1.4 配置 Less 支持（已在 vite.config.ts 中配置）

## 2. 核心渲染框架

- [ ] 2.1 实现组件注册表 `registry.ts`：定义 `FormTypeRender` 映射
- [ ] 2.2 实现 `DynamicForm.tsx` 渲染引擎：递归渲染、表单状态管理、事件联动
- [ ] 2.3 实现 `DFormBlock.tsx` 容器组件：支持 children 递归渲染
- [ ] 2.4 创建 `index.ts` 统一导出

## 3. 文本类组件实现

- [ ] 3.1 实现 `DInput.tsx`：单行文本输入（支持 prefix/suffix/allowClear/$change）
- [ ] 3.2 实现 `DNumberInput.tsx`：数字输入（支持 min/max）
- [ ] 3.3 实现 `DTextArea.tsx`：多行文本域（支持 rows）

## 4. 预览应用

- [ ] 4.1 创建预览页面路由：`form-preview/src/routes/preview.tsx`
- [ ] 4.2 实现预览页面组件：加载 `text.ts` schema、处理提交、展示结果
- [ ] 4.3 配置事件演示：实现 `$change` 联动示例（如手机号格式化）

## 5. 验证和测试

- [ ] 5.1 运行类型检查：`pnpm run build` 确保无 TypeScript 错误
- [ ] 5.2 启动预览服务：`pnpm run dev:preview` 在浏览器中测试
- [ ] 5.3 验证表单提交：填写表单并检查提交数据格式
- [ ] 5.4 验证事件联动：修改字段并检查关联字段是否自动更新
