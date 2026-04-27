import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessFileUpload 配置 schema
 * 基于 formElementSchema，添加文件上传特有的 multiple, accept, maxCount 配置
 */
export const fileUploadSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      multiple: {
        title: '允许多文件上传',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
      accept: {
        title: '接受的文件类型',
        type: 'string',
        description: '例如：image/*, .pdf, .doc, .docx, .xls, .xlsx',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入文件类型，多个用逗号分隔',
        },
      },
      maxCount: {
        title: '最大上传数量',
        type: 'number',
        default: 1,
        'x-decorator': 'FormItem',
        'x-component': 'NumberPicker',
      },
    },
  },
  ...validateSchema,
};
