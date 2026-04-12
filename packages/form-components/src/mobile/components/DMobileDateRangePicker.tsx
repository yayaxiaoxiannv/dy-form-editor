/**
 * DMobileDateRangePicker 移动端日期范围选择组件
 * 基于 Ant Design V4 DatePicker 组件封装
 * 开始日期和结束日期分开选择，一次只打开一个日历
 */

import { DatePicker } from 'antd';
import type { TDateRange, FormEventContext, FormEvents } from '../../form-type';
import moment from 'moment';

interface DMobileDateRangePickerProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TDateRange;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DMobileDateRangePicker = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DMobileDateRangePickerProps) => {
  // 注：当前版本中每个输入框独立打开日历，不会同时打开两个日历
  // setActiveField 保留用于未来扩展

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

  // 获取开始日期值
  const getStartValue = () => {
    if (!value) return null;
    const startVal = value[schema.start];
    return startVal ? moment(startVal) : null;
  };

  // 获取结束日期值
  const getEndValue = () => {
    if (!value) return null;
    const endVal = value[schema.end];
    return endVal ? moment(endVal) : null;
  };

  // 处理开始日期变更
  const handleStartChange = (_date: any, dateString: string) => {
    const newValue = {
      [schema.start]: dateString,
      [schema.end]: value?.[schema.end] || '',
    };
    onChange?.(newValue);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newValue, eventContext);
    }
  };

  // 处理结束日期变更
  const handleEndChange = (_date: any, dateString: string) => {
    const newValue = {
      [schema.start]: value?.[schema.start] || '',
      [schema.end]: dateString,
    };
    onChange?.(newValue);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newValue, eventContext);
    }
  };

  return (
    <div className="mobile-date-range-picker" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      {/* 开始日期 */}
      <DatePicker
        picker={getPicker()}
        value={getStartValue()}
        onChange={handleStartChange}
        format={getFormat()}
        placeholder={schema.placeholder || '开始日期'}
        disabled={schema.disabled}
        allowClear={!!getStartValue()}
        style={{ width: '100%' }}
      />

      {/* 结束日期 */}
      <DatePicker
        picker={getPicker()}
        value={getEndValue()}
        onChange={handleEndChange}
        format={getFormat()}
        placeholder="结束日期"
        disabled={schema.disabled}
        allowClear={!!getEndValue()}
        style={{ width: '100%' }}
      />
    </div>
  );
};
