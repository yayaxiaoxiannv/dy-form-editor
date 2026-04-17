/**
 * Desktop 端表单渲染统一导出
 */

// 核心渲染引擎
export { DynamicForm } from './DynamicForm';
export type { SlotComponents } from './DynamicForm';

// 只读预览组件
export { FormDescriptions } from './FormDescriptions';

// 组件注册表
export { FormTypeRender } from './registry';

// 具体组件
export { DInput } from './components/DInput';
export { DNumberInput } from './components/DNumberInput';
export { DTextArea } from './components/DTextArea';
export { DFormBlock } from './components/DFormBlock';
export { DSelect } from './components/DSelect';
export { DRadio } from './components/DRadio';
export { DCheckbox } from './components/DCheckbox';
export { DDatePicker } from './components/DDatePicker';
export { DDateRangePicker } from './components/DDateRangePicker';
export { DTable } from './components/DTable';
