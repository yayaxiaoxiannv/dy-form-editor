import { optionSchema } from '../schemaFactory';

/**
 * BusinessCheckbox 配置 schema
 * 复用 schemaFactory 中的 optionSchema（静态数据源配置）
 */
export const checkboxSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      useCheckAll: {
        title: '启用全选',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
    },
  },
  // 复用 Option 的静态数据配置
  dataGroup: optionSchema.dataGroup,
};
