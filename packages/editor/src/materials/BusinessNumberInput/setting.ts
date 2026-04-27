import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessNumberInput 配置 schema
 * 基于 formElementSchema，添加数字输入特有的配置项
 */
export const numberInputSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      min: {
        title: '最小值',
        type: 'number',
        'x-decorator': 'FormItem',
        'x-component': 'NumberPicker',
      },
      max: {
        title: '最大值',
        type: 'number',
        'x-decorator': 'FormItem',
        'x-component': 'NumberPicker',
      },
      placeholder: {
        title: '提示信息',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
    },
  },
  ...validateSchema,
};
