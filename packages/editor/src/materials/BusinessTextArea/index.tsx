import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Input as AntdInput } from 'antd';
import { textAreaSchema } from './setting';
import './styles.css';

export interface IBusinessTextAreaProps {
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
  rows?: number;
  allowClear?: boolean;
  classNames?: string;
  $change?: string;
  $valid?: string;
}

/**
 * BusinessTextArea - 多行文本业务组件
 */
export const BusinessTextArea: DnFC<IBusinessTextAreaProps> = (props) => {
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
    rows,
    allowClear,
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
      className={`custom-textarea-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和文本域并排
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <AntdInput.TextArea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            rows={rows}
            allowClear={allowClear}
            style={{ flex: 1 }}
          />
        </div>
      ) : (
        // 垂直布局：标题在文本域上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <AntdInput.TextArea
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            rows={rows}
            allowClear={allowClear}
          />
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessTextArea.Behavior = createBehavior({
  name: 'BusinessTextArea',
  selector: (node) => node.componentName === 'BusinessTextArea',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...textAreaSchema,
      },
    },
  },
});

// Resource 定义
BusinessTextArea.Resource = createResource({
  icon: 'TextAreaSource',
  title: '多行文本',
  elements: [
    {
      componentName: 'BusinessTextArea',
      props: {
        title: '多行文本',
        name: `textarea_${Math.random().toString(36).substring(2, 8)}`,
        type: 'textArea',
        span: 24,
        layout: 'vertical',
        rows: 4,
      },
    },
  ],
});
