import { formElementSchema } from '../schemaFactory';

/**
 * BusinessPersonSelect 配置 schema
 * 复用 formElementSchema（基础表单元素配置），添加 mode 和 deps 字段
 * 不包含 dataGroup（静态数据源配置），因为人员选择器只能使用动态数据源
 */
export const personSelectSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      mode: {
        title: '选择模式',
        type: 'string',
        enum: [
          { label: '单选', value: 'single' },
          { label: '多选', value: 'multiple' },
        ],
        default: 'single',
        'x-decorator': 'FormItem',
        'x-component': 'Radio.Group',
        'x-component-props': {
          optionType: 'button',
        },
      },
      deps: {
        title: '部门编码',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入部门编码',
        },
      },
      $datasource: {
        title: '动态数据源标识',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: 'GET_PERSONS (固定值)',
          disabled: true,
        },
        default: 'GET_PERSONS',
      },
    },
  },
};
