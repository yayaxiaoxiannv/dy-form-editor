import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessTime 配置 schema
 * 基于 formElementSchema，添加时间选择器特有的 format, allowClear 配置
 */
export const timeSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      format: {
        title: '格式化',
        type: 'string',
        description: '例如：HH:mm:ss',
        default: 'HH:mm:ss',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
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
