import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessDateRange 配置 schema
 * 基于 formElementSchema，添加日期范围选择器特有的 picker 和 format 配置
 */
export const dateElementSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      picker: {
        title: '选择器类型',
        type: 'string',
        enum: [
          { label: '日期', value: 'date' },
          { label: '月份', value: 'month' },
          { label: '周', value: 'week' },
          { label: '年份', value: 'year' },
        ],
        default: 'date',
        'x-decorator': 'FormItem',
        'x-component': 'Select',
      },
      format: {
        title: '格式化',
        type: 'string',
        description: '例如：YYYY-MM-DD',
        default: 'YYYY-MM-DD',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
      },
    },
  },
  ...validateSchema,
};
