/**
 * DInput 文本输入组件
 * 基于 Ant Design V4 Input 组件封装
 */

import { Input } from 'antd';
import type { TInput, FormEventContext, FormEvents } from '../../form-type';

interface DInputProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TInput;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DInput = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange?.(val); // 通知 antd form 更新状态

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  return (
    <Input
      placeholder={schema.placeholder}
      value={value}
      onChange={handleChange}
      disabled={schema.disabled}
      allowClear={schema.allowClear}
      prefix={schema.prefix}
      suffix={schema.suffix}
    />
  );
};
