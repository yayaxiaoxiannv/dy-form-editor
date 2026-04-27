import { optionSchema, validateSchema } from '../schemaFactory';

/**
 * BusinessRadio 配置 schema
 * 复用 schemaFactory 中的 optionSchema（静态数据源配置）
 */
export const radioSchema = {
  basicGroup: optionSchema.basicGroup,
  dataGroup: optionSchema.dataGroup,
  ...validateSchema,
};
