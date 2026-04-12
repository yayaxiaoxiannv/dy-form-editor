/**
 * DNumberInput 数字输入组件
 * 基于 Ant Design V4 InputNumber 组件封装
 */

import { InputNumber } from 'antd';
import type { TNumberInput, FormEventContext, FormEvents } from '../../form-type';

interface DNumberInputProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TNumberInput;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DNumberInput = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DNumberInputProps) => {
  const handleChange = (val: number | null) => {
    onChange?.(val); // 通知 antd form 更新状态

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  return (
    <InputNumber
      style={{ width: '100%' }}
      placeholder={schema.placeholder}
      value={value}
      onChange={handleChange}
      disabled={schema.disabled}
      min={schema.min}
      max={schema.max}
    />
  );
};
