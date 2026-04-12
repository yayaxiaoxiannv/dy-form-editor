/**
 * DRadio 单选组组件
 * 基于 Ant Design V4 Radio 组件封装
 */

import { Radio } from 'antd';
import type { TRadio, FormEventContext, FormEvents } from '../../form-type';

interface DRadioProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TRadio;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DRadio = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DRadioProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    onChange?.(val);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  return (
    <Radio.Group 
      onChange={handleChange as any} 
      value={value} 
      disabled={schema.disabled}
      className="dy-radio-group"
    >
      {schema.datasource?.map((option) => (
        <Radio
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className="dy-radio-item"
        >
          {option.label}
        </Radio>
      ))}
    </Radio.Group>
  );
};
