import { formElementSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessSwitch 配置 schema
 * 基于 formElementSchema，开关组件不需要额外配置
 */
export const switchSchema = {
  basicGroup: {
    type: 'void',
    title: '基础设置',
    'x-component': 'CollapseItem',
    properties: {
      ...formElementSchema,
    },
  },
  ...validateSchema,
};
