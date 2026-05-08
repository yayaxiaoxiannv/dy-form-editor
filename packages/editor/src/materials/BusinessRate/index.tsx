import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Rate as AntdRate } from 'antd';
import { rateSchema } from './setting';
import './styles.css';

export interface IBusinessRateProps {
  id?: string;
  name?: string;
  title?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  hidden?: boolean;
  count?: number;
  allowHalf?: boolean;
  allowClear?: boolean;
  classNames?: string;
  $change?: string;
}

/**
 * BusinessRate - 评分业务组件
 */
export const BusinessRate: DnFC<IBusinessRateProps> = (props) => {
  const {
    title,
    span,
    layout,
    value,
    onChange,
    disabled,
    hidden,
    count = 5,
    allowHalf = false,
    allowClear = true,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) {
    return null;
  }

  const renderRate = () => (
    <AntdRate
      value={value}
      onChange={onChange}
      disabled={disabled}
      count={count}
      allowHalf={allowHalf}
      allowClear={allowClear}
    />
  );

  return (
    <div
      {...engineProps}
      className={`custom-rate-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          {renderRate()}
        </div>
      ) : (
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          {renderRate()}
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessRate.Behavior = createBehavior({
  name: 'BusinessRate',
  selector: (node) => node.componentName === 'BusinessRate',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...rateSchema,
      },
    },
  },
});

// Resource 定义
BusinessRate.Resource = createResource({
  icon: 'RateSource',
  title: '评分',
  elements: [
    {
      componentName: 'BusinessRate',
      props: {
        title: '评分',
        name: `rate_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        count: 5,
        allowHalf: false,
        allowClear: true,
      },
    },
  ],
});
