import { formElementSchema } from '../schemaFactory';

/**
 * BusinessCustom 配置 schema
 * 参考 optionSchema 结构，添加自定义组件特有的 component 字段
 */
export const customSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      // 自定义组件特有字段：组件标识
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
      // 动态数据源标识
      $datasource: {
        title: '动态数据源标识',
        type: 'string',
        description: '触发变更的事件名称',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入数据源标识，如 api_user_list',
        },
      },
      // 变更事件标识
      $change: {
        title: '变更事件标识',
        type: 'string',
        description: '触发变更的事件名称，如 custom_change_event',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入事件标识，如 custom_change_event',
        },
      },
      // 校验事件标识
      $valid: {
        title: '校验事件标识',
        type: 'string',
        description: '触发校验的事件名称，如 custom_valid_event',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入事件标识，如 custom_valid_event',
        },
      },
    },
  },
  // 静态数据配置 - 与 optionSchema 结构一致
  dataGroup: {
    type: 'void',
    title: '静态数据配置',
    'x-component': 'CollapseItem',
    properties: {
      datasource: {
        type: 'array',
        'x-component': 'ArrayItems',
        'x-decorator': 'FormItem',
        items: {
          type: 'object',
          'x-component': 'ArrayItems.Item',
          'x-component-props': {
            style: {
              padding: '12px',
              border: '1px solid #e8e8e8',
              marginBottom: '12px',
              borderRadius: '4px',
              backgroundColor: '#fafafa',
            },
          },
          'x-component-props': {
            style: {
              padding: '12px',
              border: '1px solid #e8e8e8',
              marginBottom: '12px',
              borderRadius: '4px',
              backgroundColor: '#fafafa',
            },
          },
          properties: {
            layoutWrapper: {
              type: 'void',
              'x-component': 'Space',
              'x-component-props': {
                direction: 'vertical',
                style: { width: '100%' },
              },
              properties: {
                label: {
                  title: '显示名称',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': {
                    layout: 'horizontal',
                    labelWidth: 70,
                    labelAlign: 'left',
                    colon: true,
                  },
                  'x-component': 'Input',
                  'x-component-props': {
                    placeholder: '请输入显示名称',
                  },
                },
                value: {
                  title: '实际值',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': {
                    layout: 'horizontal',
                    labelWidth: 70,
                    labelAlign: 'left',
                    colon: true,
                  },
                  'x-component': 'Input',
                  'x-component-props': {
                    placeholder: '请输入实际值',
                  },
                },
                actions: {
                  type: 'void',
                  'x-component': 'Space',
                  'x-component-props': {
                    style: {
                      width: '100%',
                      justifyContent: 'flex-start',
                      marginTop: 4,
                    },
                  },
                  properties: {
                    moveUp: {
                      type: 'void',
                      'x-component': 'ArrayItems.MoveUp',
                    },
                    moveDown: {
                      type: 'void',
                      'x-component': 'ArrayItems.MoveDown',
                    },
                    remove: {
                      type: 'void',
                      'x-component': 'ArrayItems.Remove',
                    },
                  },
                },
              },
            },
          },
        },
        properties: {
          add: {
            type: 'void',
            title: '添加选项',
            'x-component': 'ArrayItems.Addition',
            'x-component-props': {
              style: {
                marginBottom: 8,
              },
            },
          },
        },
      },
    },
  },
};
