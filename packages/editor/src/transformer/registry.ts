// 业务类型 (DSL) 到 前端物料组件 (Designable) 的映射
// 注意：此映射需要与 @dy-form/components 中的 TFormBlock['children'] 类型保持一致
export const TYPE_TO_COMPONENT: Record<string, string> = {
  text: 'BusinessInput',
  number: 'BusinessNumberInput',
  textArea: 'BusinessTextArea',
  select: 'BusinessSelect',
  treeSelect: 'BusinessTreeSelect',
  radio: 'BusinessRadio',
  checkbox: 'BusinessCheckbox',
  switch: 'BusinessSwitch',
  time: 'BusinessTime',
  date: 'BusinessDate',
  dateRange: 'BusinessDateRange',
  table: 'BusinessTable',
  file: 'BusinessFileUpload',
  transfer: 'BusinessTransfer',
  slot: 'BusinessSlot',
  custom: 'BusinessCustom',
  rate: 'BusinessRate',
  formBlock: 'FormBlock',
};

// 前端物料组件到业务类型的反向映射字典
export const COMPONENT_TO_TYPE: Record<string, string> = Object.entries(TYPE_TO_COMPONENT).reduce(
  (acc, [type, component]) => {
    acc[component] = type;
    return acc;
  },
  {} as Record<string, string>
);
