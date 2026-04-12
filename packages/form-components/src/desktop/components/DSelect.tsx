/**
 * DSelect 下拉选择组件
 * 基于 Ant Design V4 Select 组件封装
 * 支持单选/多选、本地数据源/远程数据源、搜索功能
 */

import { Select } from 'antd';
import { useEffect, useState } from 'react';
import type { TSelect, FormEventContext, FormEvents, KV } from '../../form-type';

interface DSelectProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TSelect;
  eventContext?: FormEventContext;
  events?: FormEvents;
  dataSourceFetcher?: () => Promise<KV[]>;
}

export const DSelect = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
  dataSourceFetcher,
}: DSelectProps) => {
  const [options, setOptions] = useState<KV[]>(schema.datasource || []);
  const [loading, setLoading] = useState(false);

  // 加载远程数据源
  useEffect(() => {
    if (schema.$datasource && dataSourceFetcher) {
      setLoading(true);
      dataSourceFetcher()
        .then((data) => {
          setOptions(data);
        })
        .catch((error) => {
          console.error('加载远程数据源失败:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [schema.$datasource, dataSourceFetcher]);

  const handleChange = (val: string | string[]) => {
    onChange?.(val);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  // 单选模式下确保值为单个字符串
  const getMode = () => {
    if (schema.mode === 'multiple') {
      return 'multiple' as const;
    }
    return undefined;
  };

  return (
    <Select
      mode={getMode()}
      value={value}
      onChange={handleChange}
      placeholder={schema.placeholder}
      disabled={schema.disabled}
      allowClear={schema.allowClear}
      showSearch={schema.showSearch}
      options={options}
      fieldNames={{ label: 'label', value: 'value' }}
      loading={loading}
      optionFilterProp="label"
    />
  );
};
