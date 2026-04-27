import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessTextArea 配置 schema
 * 基于 formElementSchema，添加多行文本特有的 rows 配置
 */
export const textAreaSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      rows: {
        title: '文本行数',
        type: 'number',
        default: 4,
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
