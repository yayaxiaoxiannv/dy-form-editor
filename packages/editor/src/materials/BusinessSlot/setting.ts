import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessSlot 配置 schema
 * 插槽组件只需配置 component 标识
 */
export const slotSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
      // 插槽组件特有字段：组件标识
      component: {
        title: '组件标识',
        type: 'string',
        description: '运行时从 slotComponents 映射中查找的组件名',
        'x-decorator': 'FormItem',
        'x-component': 'Input',
        'x-component-props': {
          placeholder: '请输入组件标识，如 MyPicker',
        },
      },
    },
  },
  ...validateSchema,
};
