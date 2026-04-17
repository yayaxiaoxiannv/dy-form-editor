/**
 * Mobile 端表单渲染统一导出
 */

// 核心渲染引擎
export { DynamicForm } from './DynamicForm';
export { DynamicForm as MobileDynamicForm } from './DynamicForm';
export type { SlotComponents } from './DynamicForm';

// 只读预览组件
export { MobileFormDescriptions } from './MobileFormDescriptions';

// 组件注册表
export { FormTypeRender } from './mobileRegistry';

// 复用 Desktop 组件
export { DInput } from '../desktop/components/DInput';
export { DNumberInput } from '../desktop/components/DNumberInput';
export { DTextArea } from '../desktop/components/DTextArea';
export { DFormBlock } from '../desktop/components/DFormBlock';
export { DSelect } from '../desktop/components/DSelect';
export { DRadio } from '../desktop/components/DRadio';
export { DCheckbox } from '../desktop/components/DCheckbox';
export { DDatePicker } from '../desktop/components/DDatePicker';
export { DDateRangePicker } from '../desktop/components/DDateRangePicker';
export { DTable } from '../desktop/components/DTable';

// 移动端专用组件
export { DMobileDateRangePicker } from './components/DMobileDateRangePicker';
export { DMobileTable } from './components/DMobileTable';
