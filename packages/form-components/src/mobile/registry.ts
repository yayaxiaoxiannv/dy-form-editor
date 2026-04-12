/**
 * Mobile 端组件注册表
 * 复用 Desktop 组件
 */

import { DInput } from '../desktop/components/DInput';
import { DNumberInput } from '../desktop/components/DNumberInput';
import { DTextArea } from '../desktop/components/DTextArea';
import { DFormBlock } from '../desktop/components/DFormBlock';
import { DSelect } from '../desktop/components/DSelect';
import { DRadio } from '../desktop/components/DRadio';
import { DCheckbox } from '../desktop/components/DCheckbox';

/**
 * 表单类型渲染器注册表
 */
export const FormTypeRender: Record<string, React.FC<any>> = {
  text: DInput,
  textArea: DTextArea,
  number: DNumberInput,
  formBlock: DFormBlock,
  select: DSelect,
  radio: DRadio,
  checkbox: DCheckbox,
};
