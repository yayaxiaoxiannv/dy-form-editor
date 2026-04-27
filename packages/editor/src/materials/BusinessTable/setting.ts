import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessTable 配置 schema
 * 基于 formElementSchema，添加表格特有的 bordered、canInsert 和 columns 配置
 */
export const tableSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      bordered: {
        title: '显示边框',
        type: 'boolean',
        default: true,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
      canInsert: {
        title: '允许新增行',
        type: 'boolean',
        default: true,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
    },
  },
  columnGroup: {
    type: 'void',
    title: '数据列配置',
    'x-component': 'CollapseItem',
    properties: {
      columns: {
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
          properties: {
            layoutWrapper: {
              type: 'void',
              'x-component': 'Space',
              'x-component-props': {
                direction: 'vertical',
                style: { width: '100%' },
              },
              properties: {
                title: {
                  title: '列名称',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Input',
                  'x-component-props': { placeholder: '列显示的标题' },
                },
                name: {
                  title: '字段名',
                  type: 'string',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Input',
                  'x-component-props': { placeholder: '数据字段' },
                },
                type: {
                  title: '控件类型',
                  type: 'string',
                  enum: [
                    { label: '文本输入 (Input)', value: 'text' },
                    { label: '下拉选择 (Select)', value: 'select' },
                    { label: '单选框 (Radio)', value: 'radio' },
                    { label: '复选框 (Checkbox)', value: 'checkbox' },
                    { label: '日期选择 (Date)', value: 'date' },
                  ],
                  default: 'text',
                  'x-decorator': 'FormItem',
                  'x-decorator-props': { layout: 'horizontal', labelWidth: 70, labelAlign: 'left', colon: true },
                  'x-component': 'Select',
                },
                advancedProps: {
                  type: 'object',
                  'x-component': 'ColumnAdvancedSetter',
                  'x-reactions': {
                    dependencies: ['.type'],
                    fulfill: {
                      state: {
                        visible: '{{ ["select", "radio", "checkbox"].includes($deps[0]) }}',
                      },
                    },
                  },
                },
                actions: {
                  type: 'void',
                  'x-component': 'Space',
                  'x-component-props': {
                    style: { width: '100%', justifyContent: 'flex-start', marginTop: 4 },
                  },
                  properties: {
                    moveUp: { type: 'void', 'x-component': 'ArrayItems.MoveUp' },
                    moveDown: { type: 'void', 'x-component': 'ArrayItems.MoveDown' },
                    remove: { type: 'void', 'x-component': 'ArrayItems.Remove' },
                  },
                },
              },
            },
          },
        },
        properties: {
          add: {
            type: 'void',
            title: '添加新列',
            'x-component': 'ArrayItems.Addition',
            'x-component-props': { style: { marginBottom: 8 } },
          },
        },
      },
    },
  },
  ...validateSchema,
};
