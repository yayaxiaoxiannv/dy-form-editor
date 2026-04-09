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
 *
 * 基于 Ant Design DatePicker.RangePicker 实现
 * 支持日期/月份/周/年份范围选择
 * 实现 [string, string] <-> [moment, moment] 双向转换（阻抗失配处理）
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

  // 如果 hidden 为 true，不渲染任何内容
  if (hidden) {
    return null;
  }

  // 分割 placeholder：使用逗号分割为开始和结束日期的占位符
  const placeholderArray = placeholder
    ? placeholder.split(',').map((p) => p.trim())
    : ['开始日期', '结束日期'];
  const [startPlaceholder, endPlaceholder] = placeholderArray.length === 2
    ? placeholderArray
    : [placeholder || '开始日期', placeholder || '结束日期'];

  // 阻抗消除：[String, String] -> [Moment, Moment]
  const momentValue: [Moment, Moment] | null =
    Array.isArray(value) && value.length === 2 && value[0] && value[1]
      ? [moment(value[0], format), moment(value[1], format)]
      : null;

  // 阻抗消除：[Moment, Moment] -> [String, String]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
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
        // 水平布局：标题和日期范围选择器并排
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1 }}>{renderContent()}</div>
        </div>
      ) : (
        // 垂直布局：标题在日期范围选择器上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          {renderContent()}
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessDateRange.Behavior = createBehavior({
  name: 'BusinessDateRange',
  selector: (node) => node.componentName === 'BusinessDateRange',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        // 使用 Schema Factory 定义的 dateElementSchema
        ...dateElementSchema,
      },
    },
  },
});

// Resource 定义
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
        placeholder: '开始日期，结束日期',
      },
    },
  ],
});
