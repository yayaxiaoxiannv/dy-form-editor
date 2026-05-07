/**
 * DRate 评分组件
 * 基于 Ant Design Rate 组件封装
 */

import { Rate } from 'antd';
import type { TRate, FormEventContext, FormEvents } from '../../form-type';

interface DRateProps {
  value?: number;
  onChange?: (val: number) => void;
  schema: TRate;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DRate = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DRateProps) => {
  const handleChange = (val: number) => {
    onChange?.(val);

    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  return (
    <Rate
      value={value}
      onChange={handleChange}
      disabled={schema.disabled}
      count={schema.count ?? 5}
      allowHalf={schema.allowHalf ?? false}
      allowClear={schema.allowClear ?? true}
    />
  );
};
