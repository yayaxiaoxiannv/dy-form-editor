/**
 * Mock 数据统一导出
 * 包含所有测试场景的 schema、events 和 dataSources
 */

export { textFormSchema, textFormEvents, textFormDataSources, textFormDefaultValues } from './text';
export { selectFormSchema, selectFormEvents, selectFormDataSources, selectFormDefaultValues } from './select';
export { dateFormSchema, dateFormEvents, dateFormDataSources, dateFormDefaultValues } from './date';
export { fileFormSchema, fileFormEvents, fileFormDataSources, fileFormDefaultValues } from './file';
export { tableFormSchema, tableFormEvents, tableFormDataSources, tableFormDefaultValues } from './table';
export { formBlockFormSchema, formBlockFormEvents, formBlockFormDataSources, formBlockFormDefaultValues } from './formBlock';
export { 
  combinationsFormSchema, 
  combinationsFormEvents, 
  combinationsFormDataSources,
  combinationsFormDefaultValues,
} from './combinations';

import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';

import {
  textFormSchema, textFormEvents, textFormDataSources, textFormDefaultValues,
} from './text';
import {
  selectFormSchema, selectFormEvents, selectFormDataSources, selectFormDefaultValues,
} from './select';
import {
  dateFormSchema, dateFormEvents, dateFormDataSources, dateFormDefaultValues,
} from './date';
import {
  fileFormSchema, fileFormEvents, fileFormDataSources, fileFormDefaultValues,
} from './file';
import {
  tableFormSchema, tableFormEvents, tableFormDataSources, tableFormDefaultValues,
} from './table';
import {
  formBlockFormSchema, formBlockFormEvents, formBlockFormDataSources, formBlockFormDefaultValues,
} from './formBlock';
import {
  combinationsFormSchema, combinationsFormEvents, combinationsFormDataSources, combinationsFormDefaultValues,
} from './combinations';

export interface MockScenario {
  id: string;
  label: string;
  schema: TFormBlock[];
  events: FormEvents;
  dataSources: DataSourceFetchers;
  defaultValues?: Record<string, any>;
}

export const mockScenarios: MockScenario[] = [
  {
    id: 'text-form',
    label: '文本类表单',
    schema: textFormSchema,
    events: textFormEvents,
    dataSources: textFormDataSources,
    defaultValues: textFormDefaultValues,
  },
  {
    id: 'select-form',
    label: '选项类表单',
    schema: selectFormSchema,
    events: selectFormEvents,
    dataSources: selectFormDataSources,
    defaultValues: selectFormDefaultValues,
  },
  {
    id: 'date-form',
    label: '日期类表单',
    schema: dateFormSchema,
    events: dateFormEvents,
    dataSources: dateFormDataSources,
    defaultValues: dateFormDefaultValues,
  },
  {
    id: 'file-form',
    label: '文件类表单',
    schema: fileFormSchema,
    events: fileFormEvents,
    dataSources: fileFormDataSources,
    defaultValues: fileFormDefaultValues,
  },
  {
    id: 'table-form',
    label: '表格类表单',
    schema: tableFormSchema,
    events: tableFormEvents,
    dataSources: tableFormDataSources,
    defaultValues: tableFormDefaultValues,
  },
  {
    id: 'formblock-form',
    label: '容器类表单',
    schema: formBlockFormSchema,
    events: formBlockFormEvents,
    dataSources: formBlockFormDataSources,
    defaultValues: formBlockFormDefaultValues,
  },
  {
    id: 'combinations-form',
    label: '组合表单',
    schema: combinationsFormSchema,
    events: combinationsFormEvents,
    dataSources: combinationsFormDataSources,
    defaultValues: combinationsFormDefaultValues,
  },
];
