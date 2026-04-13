/**
 * 组件注册表
 * 定义 schema type 到 React 组件的映射关系
 */

import { DInput } from './components/DInput';
import { DNumberInput } from './components/DNumberInput';
import { DTextArea } from './components/DTextArea';
import { DFormBlock } from './components/DFormBlock';
import { DSelect } from './components/DSelect';
import { DPersonSelect } from './components/DPersonSelect';
import { DRadio } from './components/DRadio';
import { DCheckbox } from './components/DCheckbox';
import { DDatePicker } from './components/DDatePicker';
import { DDateRangePicker } from './components/DDateRangePicker';
import { DTable } from './components/DTable';

/**
 * 表单类型渲染器注册表
 * key: schema 中定义的 type
 * value: 对应的 React 组件
 */
export const FormTypeRender: Record<string, React.FC<any>> = {
  text: DInput,
  textArea: DTextArea,
  number: DNumberInput,
  formBlock: DFormBlock,
  select: DSelect,
  personSelect: DPersonSelect,
  radio: DRadio,
  checkbox: DCheckbox,
  date: DDatePicker,
  dateRange: DDateRangePicker,
  table: DTable,
};
