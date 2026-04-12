import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { DatePicker } from 'antd';
import moment from 'moment';
import type { Moment } from 'moment';
import { dateElementSchema } from '../schemaFactory';
import './styles.css';

const { RangePicker } = DatePicker;

export interface IBusinessDateRangeProps {
  title?: string;
  name?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  picker?: 'date' | 'month' | 'week' | 'year';
  format?: string;
  value?: [string, string];
  onChange?: (value: [string, string]) => void;
  disabled?: boolean;
  allowClear?: boolean;
  hidden?: boolean;
  $change?: string;
  classNames?: string;
}

/**
 * BusinessDateRange - 日期范围选择业务组件
 */
export const BusinessDateRange: DnFC<IBusinessDateRangeProps> = (props) => {
  const {
    title,
    span,
    layout,
    picker,
    format = 'YYYY-MM-DD',
    placeholder,
    value,
    onChange,
    disabled,
    allowClear,
    hidden,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) return null;

  const placeholderArray = placeholder
    ? placeholder.split(',').map((p) => p.trim())
    : ['开始日期', '结束日期'];
  const [startPlaceholder, endPlaceholder] = placeholderArray.length === 2
    ? placeholderArray
    : [placeholder || '开始日期', placeholder || '结束日期'];

  const momentValue: [Moment, Moment] | null =
    Array.isArray(value) && value.length === 2 && value[0] && value[1]
      ? [moment(value[0], format), moment(value[1], format)]
      : null;

  const handleChange = (_dates: any, dateStrings: [string, string]) => {
    onChange?.(dateStrings);
  };

  const renderContent = () => (
    <RangePicker
      style={{ width: '100%' }}
      picker={picker || 'date'}
      format={format}
      value={momentValue}
      onChange={handleChange}
      disabled={disabled}
      allowClear={allowClear}
      placeholder={[startPlaceholder, endPlaceholder]}
    />
  );

  return (
    <div
      {...engineProps}
      className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1 }}>{renderContent()}</div>
        </div>
      ) : (
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          {renderContent()}
        </div>
      )}
    </div>
  );
};

BusinessDateRange.Behavior = createBehavior({
  name: 'BusinessDateRange',
  selector: (node) => node.componentName === 'BusinessDateRange',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...dateElementSchema,
      },
    },
  },
});

BusinessDateRange.Resource = createResource({
  icon: 'DateRangePickerSource',
  title: '日期范围',
  elements: [
    {
      componentName: 'BusinessDateRange',
      props: {
        title: '日期范围',
        name: `daterange_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        picker: 'date',
        format: 'YYYY-MM-DD',
      },
    },
  ],
});