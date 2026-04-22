/**
 * DRadio 单选组组件
 * 基于 Ant Design V4 Radio 组件封装
 * 支持本地数据源/远程数据源
 */

import { Radio } from 'antd';
import { useEffect, useState } from 'react';
import type { TRadio, FormEventContext, FormEvents, KV } from '../../form-type';

interface DRadioProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TRadio;
  eventContext?: FormEventContext;
  events?: FormEvents;
  dataSourceFetcher?: () => Promise<KV[]>;
}

export const DRadio = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
  dataSourceFetcher,
}: DRadioProps) => {
  const [options, setOptions] = useState<KV[]>(schema.datasource || []);

  // 加载远程数据源
  useEffect(() => {
    if (schema.$datasource && dataSourceFetcher) {
      dataSourceFetcher()
        .then((data) => {
          setOptions(data);
        })
        .catch((error) => {
          console.error('[DRadio] 加载远程数据源失败:', error);
        });
    }
  }, [schema.$datasource, dataSourceFetcher]);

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
      {options.map((option) => (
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
