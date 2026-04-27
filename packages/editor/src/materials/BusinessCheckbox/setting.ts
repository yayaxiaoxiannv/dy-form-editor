import { formElementSchema, optionSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessCheckbox 配置 schema
 * 基于 formElementSchema + 数据源配置 + 复选框特有字段
 * 注意：复选框没有 mode 字段（始终为多选）
 */
export const checkboxSchema = {
  // 基础配置：formElementSchema + $datasource + useCheckAll
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      // 动态数据源标识（来自 TOption）
      $datasource: {
        title: '动态数据源标识',
        type: 'string',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入数据源标识，如 dict_type',
        },
      },
      // 复选框特有字段：启用全选
      useCheckAll: {
        title: '启用全选',
        type: 'boolean',
        default: false,
        'x-decorator': 'FormItem',
        'x-component': 'Switch',
      },
    },
  },
  // 复用 Option 的静态数据配置
  dataGroup: optionSchema.dataGroup,
  ...validateSchema,
};
