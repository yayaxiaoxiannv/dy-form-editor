/**
 * DPersonSelect 部门人员选择组件
 * 基于 Ant Design V4 Select 组件封装
 * 支持单选/多选、通过 $datasource: 'GET_PERSONS' 加载远程人员数据
 */

import { Select } from 'antd';
import { useEffect, useState } from 'react';
import type { TPersonSelect, FormEventContext, FormEvents, KV } from '../../form-type';

interface DPersonSelectProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TPersonSelect;
  eventContext?: FormEventContext;
  events?: FormEvents;
  dataSourceFetcher?: (deps?: string) => Promise<KV[]>;
}

export const DPersonSelect = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
  dataSourceFetcher,
}: DPersonSelectProps) => {
  const [options, setOptions] = useState<KV[]>([]);
  const [loading, setLoading] = useState(false);

  // 加载远程人员数据源
  useEffect(() => {
    // 人员选择器只能通过 $datasource: 'GET_PERSONS' 加载数据
    if (schema.$datasource === 'GET_PERSONS' && dataSourceFetcher) {
      setLoading(true);
      // 传入部门编码作为参数
      dataSourceFetcher(schema.deps)
        .then((data) => {
          setOptions(data);
        })
        .catch((error) => {
          console.error('加载人员数据失败:', error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [schema.$datasource, schema.deps, dataSourceFetcher]);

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
      placeholder={schema.placeholder || '请选择人员'}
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
