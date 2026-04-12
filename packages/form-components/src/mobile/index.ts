/**
 * Mobile 端表单渲染统一导出
 */

// 核心渲染引擎
export { DynamicForm } from './DynamicForm';
export { DynamicForm as MobileDynamicForm } from './DynamicForm';

// 组件注册表
export { FormTypeRender } from './registry';

// 复用 Desktop 组件
export { DInput } from '../desktop/components/DInput';
export { DNumberInput } from '../desktop/components/DNumberInput';
export { DTextArea } from '../desktop/components/DTextArea';
export { DFormBlock } from '../desktop/components/DFormBlock';
export { DSelect } from '../desktop/components/DSelect';
export { DRadio } from '../desktop/components/DRadio';
export { DCheckbox } from '../desktop/components/DCheckbox';
