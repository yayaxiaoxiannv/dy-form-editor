/**
 * DDatePicker 日期选择组件
 * 基于 Ant Design V4 DatePicker 组件封装
 * 支持 date/week/month/year 多种选择模式
 */

import { DatePicker } from 'antd';
import type { TDate, FormEventContext, FormEvents } from '../../form-type';
import moment from 'moment';

interface DDatePickerProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TDate;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DDatePicker = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DDatePickerProps) => {
  const handleChange = (_date: any, dateString: string) => {
    onChange?.(dateString);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](dateString, eventContext);
    }
  };

  // 获取 picker 类型
  const getPicker = () => {
    switch (schema.picker) {
      case 'week':
        return 'week' as const;
      case 'month':
        return 'month' as const;
      case 'year':
        return 'year' as const;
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
      case 'week':
        return 'YYYY-wo 周';
      case 'month':
        return 'YYYY-MM';
      case 'year':
        return 'YYYY';
      default:
        return 'YYYY-MM-DD';
    }
  };

  return (
    <DatePicker
      picker={getPicker()}
      value={value ? moment(value) : null}
      onChange={handleChange}
      format={getFormat()}
      placeholder={schema.placeholder}
      disabled={schema.disabled}
      allowClear={schema.allowClear}
      style={{ width: '100%' }}
    />
  );
};
