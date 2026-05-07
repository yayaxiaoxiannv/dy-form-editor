import { DInput } from './components/DInput';
import { DNumberInput } from './components/DNumberInput';
import { DTextArea } from './components/DTextArea';
import { DFormBlock } from './components/DFormBlock';
import { DSelect } from './components/DSelect';
import { DRadio } from './components/DRadio';
import { DCheckbox } from './components/DCheckbox';
import { DDatePicker } from './components/DDatePicker';
import { DDateRangePicker } from './components/DDateRangePicker';
import { DTable } from './components/DTable';
import { DSwitch } from './components/DSwitch';
import { DTimePicker } from './components/DTimePicker';
import { DFileUpload } from './components/DFileUpload';
import { DRate } from './components/DRate';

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
  radio: DRadio,
  checkbox: DCheckbox,
  date: DDatePicker,
  dateRange: DDateRangePicker,
  table: DTable,
  switch: DSwitch,
  time: DTimePicker,
  file: DFileUpload,
  rate: DRate,
};
