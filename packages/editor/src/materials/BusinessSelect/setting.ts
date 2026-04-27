import { optionSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessSelect 配置 schema
 * 复用 schemaFactory 中的 optionSchema（静态数据源配置）
 */
export const selectSchema = {
  basicGroup: optionSchema.basicGroup,
  dataGroup: optionSchema.dataGroup,
  ...validateSchema,
};
