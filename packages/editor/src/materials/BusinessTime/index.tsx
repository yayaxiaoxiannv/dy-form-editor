import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { TimePicker } from 'antd';
import moment from 'moment';
import type { Moment } from 'moment';
import { timeSchema } from './setting';
import './styles.css';

export interface IBusinessTimeProps {
  id?: string;
  name?: string;
  title?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  hidden?: boolean;
  format?: string;
  allowClear?: boolean;
  classNames?: string;
  $change?: string;
}

/**
 * BusinessTime - 时间选择器业务组件
 */
export const BusinessTime: DnFC<IBusinessTimeProps> = (props) => {
  const {
    title,
    span,
    layout,
    value,
    onChange,
    placeholder,
    disabled,
    hidden,
    format,
    allowClear,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) {
    return null;
  }

  const timeValue = value ? moment(value, format || 'HH:mm:ss') : null;

  const handleChange = (time: Moment | null) => {
    onChange?.(time ? time.format(format || 'HH:mm:ss') : '');
  };

  return (
    <div
      {...engineProps}
      className={`custom-time-picker-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <TimePicker
              value={timeValue}
              onChange={handleChange}
              placeholder={placeholder}
              disabled={disabled}
              format={format}
              allowClear={allowClear}
              style={{ width: '100%' }}
            />
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <TimePicker
            value={timeValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            format={format}
            allowClear={allowClear}
            style={{ width: '100%' }}
          />
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessTime.Behavior = createBehavior({
  name: 'BusinessTime',
  selector: (node) => node.componentName === 'BusinessTime',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...timeSchema,
      },
    },
  },
});

// Resource 定义
BusinessTime.Resource = createResource({
  icon: 'TimePickerSource',
  title: '时间选择',
  elements: [
    {
      componentName: 'BusinessTime',
      props: {
        title: '时间选择',
        name: `time_${Math.random().toString(36).substring(2, 8)}`,
        type: 'time',
        span: 24,
        layout: 'vertical',
        format: 'HH:mm:ss',
        allowClear: true,
      },
    },
  ],
});
