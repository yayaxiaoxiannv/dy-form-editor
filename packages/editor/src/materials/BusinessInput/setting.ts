import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessInput 配置 schema
 * 基于 formElementSchema，添加文本输入特有的 prefix/suffix 配置
 */
export const textSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      prefix: {
        title: '前缀文字',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
      suffix: {
        title: '后缀文字',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
    },
  },
  ...validateSchema,
};
