/**
 * DTimePicker 时间选择组件
 * 基于 Ant Design TimePicker 组件封装
 */

import { TimePicker } from 'antd';
import moment from 'moment';
import type { Moment } from 'moment';
import type { TTime } from '../../form-type';

interface DTimePickerProps {
  value?: string;
  onChange?: (val: string) => void;
  schema: TTime;
}

export const DTimePicker = ({
  value,
  onChange,
  schema,
}: DTimePickerProps) => {
  const format = schema.format || 'HH:mm:ss';

  const handleChange = (_time: Moment | null, timeStr: string) => {
    onChange?.(timeStr || '');
  };

  return (
    <TimePicker
      value={value ? moment(value, format) : null}
      onChange={handleChange}
      format={format}
      allowClear={schema.allowClear}
      disabled={schema.disabled}
      style={{ width: '100%' }}
    />
  );
};
