import { formElementSchema } from '../schemaFactory';

/**
 * BusinessCustom 配置 schema
 * 基于 formElementSchema，添加自定义组件特有的 component, datasource, $datasource 配置
 */
export const customSchema = {
  basicGroup: {
    type: 'text',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      component: {
        title: '组件标识',
        type: 'string',
        description: '自定义组件的唯一标识',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入组件标识，如 CustomTable',
        },
      },
      $datasource: {
        title: '动态数据源标识',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入数据源标识，如 api_user_list',
        },
      },
    },
  },
  dataGroup: {
    type: 'void',
    title: '静态数据配置',
    'x-component': 'CollapseItem',
    properties: {
      datasource: {
        type: 'object',
        'x-component': 'Input',
        'x-decorator': 'FormItem',
        'x-component-props': {
          placeholder: 'JSON 格式的数据，如 {"key": "value"}',
        },
      },
    },
  },
};
