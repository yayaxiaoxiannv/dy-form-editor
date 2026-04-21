export type * from './form-type';
export * as SchemaBuilder from './base/SchemaBuilder';

// Desktop 端渲染
export * from './desktop';

// Mobile 端渲染（不导出重复的组件，只导出 DynamicForm）
export { DynamicForm as MobileDynamicForm } from './mobile';
export { MobileFormDescriptions } from './mobile';

// Mock 数据（不包含类型，避免重复导出）
export {
  textFormSchema,
  textFormEvents,
  textFormDataSources,
  textFormDefaultValues,
  selectFormSchema,
  selectFormEvents,
  selectFormDataSources,
  selectFormDefaultValues,
  dateFormSchema,
  dateFormEvents,
  dateFormDataSources,
  dateFormDefaultValues,
  fileFormSchema,
  fileFormEvents,
  fileFormDataSources,
  fileFormDefaultValues,
  tableFormSchema,
  tableFormEvents,
  tableFormDataSources,
  tableFormDefaultValues,
  formBlockFormSchema,
  formBlockFormEvents,
  formBlockFormDataSources,
  formBlockFormDefaultValues,
  combinationsFormSchema,
  combinationsFormEvents,
  combinationsFormDataSources,
  combinationsFormDefaultValues,
  mockScenarios,
} from './mock';
export type { MockScenario } from './mock';