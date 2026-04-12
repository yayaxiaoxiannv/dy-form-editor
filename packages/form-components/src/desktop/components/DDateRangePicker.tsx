/**
 * DDateRangePicker 日期范围选择组件
 * 基于 Ant Design V4 DatePicker.RangePicker 组件封装
 * 支持日期范围和月份范围选择
 */

import { DatePicker } from 'antd';
import type { TDateRange, FormEventContext, FormEvents } from '../../form-type';
import moment from 'moment';

interface DDateRangePickerProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TDateRange;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DDateRangePicker = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DDateRangePickerProps) => {
  const handleChange = (_dates: any, dateStrings: [string, string]) => {
    // 将值转换为 { start: string, end: string } 格式
    const newValue = {
      [schema.start]: dateStrings[0],
      [schema.end]: dateStrings[1],
    };
    onChange?.(newValue);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newValue, eventContext);
    }
  };

  // 获取 picker 类型
  const getPicker = () => {
    switch (schema.picker) {
      case 'month':
        return 'month' as const;
      default:
        return 'date' as const;
    }
  };

  // 获取默认格式
  const getFormat = () => {
    if (schema.format) {
      return schema.format;
    }
    switch (schema.picker) {
      case 'month':
        return 'YYYY-MM';
      default:
        return 'YYYY-MM-DD';
    }
  };

  // 将 value 转换为 DatePicker.RangePicker 需要的格式 [start, end]
  const getRangeValue = () => {
    if (!value) {
      return undefined;
    }
    const startVal = value[schema.start];
    const endVal = value[schema.end];
    if (startVal || endVal) {
      return [
        startVal ? moment(startVal) : null,
        endVal ? moment(endVal) : null,
      ] as any;
    }
    return undefined;
  };

  const placeholder: [string, string] = [
    schema.placeholder || '开始日期',
    '结束日期'
  ];

  return (
    <DatePicker.RangePicker
      picker={getPicker()}
      value={getRangeValue()}
      onChange={handleChange}
      format={getFormat()}
      placeholder={placeholder}
      disabled={schema.disabled}
      allowClear={schema.allowClear}
      style={{ width: '100%' }}
    />
  );
};
