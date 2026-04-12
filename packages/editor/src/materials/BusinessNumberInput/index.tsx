import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { InputNumber as AntdInputNumber } from 'antd';
import { numberInputSchema } from './setting';
import './styles.css';

export interface IBusinessNumberInputProps {
  id?: string;
  name?: string;
  title?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: number | null;
  onChange?: (value: number | null) => void;
  disabled?: boolean;
  allowClear?: boolean;
  hidden?: boolean;
  min?: number;
  max?: number;
  classNames?: string;
  $change?: string;
  $valid?: string;
}

/**
 * BusinessNumberInput - 数字输入业务组件
 */
export const BusinessNumberInput: DnFC<IBusinessNumberInputProps> = (props) => {
  // 分离业务属性和引擎注入的属性
  const {
    title,
    span,
    layout,
    value,
    onChange,
    placeholder,
    disabled,
    hidden,
    min,
    max,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  // 如果 hidden 为 true，不渲染任何内容
  if (hidden) {
    return null;
  }

  return (
    <div
      {...engineProps}
      className={`custom-number-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和输入框并排
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <AntdInputNumber
            value={value ?? null}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            min={min}
            max={max}
            style={{ flex: 1 }}
          />
        </div>
      ) : (
        // 垂直布局：标题在输入框上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <AntdInputNumber
            value={value ?? null}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            min={min}
            max={max}
          />
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessNumberInput.Behavior = createBehavior({
  name: 'BusinessNumberInput',
  selector: (node) => node.componentName === 'BusinessNumberInput',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...numberInputSchema,
      },
    },
  },
});

// Resource 定义
BusinessNumberInput.Resource = createResource({
  icon: 'NumberPickerSource',
  title: '数字输入',
  elements: [
    {
      componentName: 'BusinessNumberInput',
      props: {
        title: '数字输入',
        name: `number_${Math.random().toString(36).substring(2, 8)}`,
        type: 'number',
        span: 24,
        layout: 'vertical',
      },
    },
  ],
});
