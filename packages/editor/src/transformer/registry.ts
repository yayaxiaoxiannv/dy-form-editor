// 业务类型 (DSL) 到 前端物料组件 (Designable) 的映射
export const TYPE_TO_COMPONENT: Record<string, string> = {
  text: 'BusinessInput',
  select: 'BusinessSelect',
  radio: 'BusinessRadio',
  checkbox: 'BusinessCheckbox',
  date: 'BusinessDate',
  dateRange: 'BusinessDateRange',
  table: 'BusinessTable',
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
