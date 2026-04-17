/**
 * Mobile 端组件注册表
 * 支持移动端专用组件，其他组件复用 Desktop 组件
 */

import { DInput } from '../desktop/components/DInput';
import { DNumberInput } from '../desktop';
import { DTextArea } from '../desktop/components/DTextArea';
import { DFormBlock } from '../desktop/components/DFormBlock';
import { DSelect } from '../desktop/components/DSelect';
import { DRadio } from '../desktop/components/DRadio';
import { DCheckbox } from '../desktop/components/DCheckbox';
import { DDatePicker } from '../desktop/components/DDatePicker';
import { DSwitch } from '../desktop/components/DSwitch';
import { DTimePicker } from '../desktop/components/DTimePicker';
import { DFileUpload } from '../desktop/components/DFileUpload';
import { DMobileDateRangePicker } from './components/DMobileDateRangePicker';
import { DMobileTable } from './components/DMobileTable';

/**
 * 表单类型渲染器注册表
 * 移动端专用：dateRange 使用 DMobileDateRangePicker，table 使用 DMobileTable
 * 其他组件（switch/time/file）与桌面端共用
 */
export const FormTypeRender: Record<string, React.FC<any>> = {
  // 复用 desktop 组件
  text: DInput,
  textArea: DTextArea,
  number: DNumberInput,
  formBlock: DFormBlock,
  select: DSelect,
  radio: DRadio,
  checkbox: DCheckbox,
  date: DDatePicker,
  switch: DSwitch,
  time: DTimePicker,
  file: DFileUpload,
  // 移动端专用组件
  dateRange: DMobileDateRangePicker,
  table: DMobileTable,
};
