import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessRate 配置 schema
 * 基于 formElementSchema，添加评分特有的 count/allowHalf/allowClear 配置
 */
export const rateSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      count: {
        title: '最大星数',
        type: 'number',
        default: 5,
        'x-decorator': 'FormItem',
        'x-component': 'NumberPicker',
        'x-component-props': {
          min: 1,
          max: 10,
          placeholder: '默认 5',
        },
      },
      allowHalf: {
        title: '允许半星',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
      allowClear: {
        title: '允许清除',
        type: 'boolean',
        default: true,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
    },
  },
  ...validateSchema,
};
