import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Input as AntdInput } from 'antd';
import { textSchema } from '../schemaFactory';
import './styles.css';

export interface IBusinessInputProps {
  id?: string;
  name?: string;
  title?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  allowClear?: boolean;
  hidden?: boolean;
  prefix?: string;
  suffix?: string;
  classNames?: string;
  $change?: string;
  $valid?: string;
}

/**
 * BusinessInput - 单行文本业务组件
 * 
 * 支持在 FormBlock 中通过 span 属性配置占位栏数
 * 支持 horizontal/vertical 两种布局模式
 * 
 * PC 端：8/12/24 三种 span 值
 * 移动端：通过 CSS 媒体查询自动调整为 12 或 24
 */
export const BusinessInput: DnFC<IBusinessInputProps> = (props) => {
  // 分离业务属性和引擎注入的属性（engineProps 包含 data-designer-node-id 等）
  const { 
    title, 
    span, 
    layout, 
    prefix, 
    suffix, 
    value, 
    onChange, 
    placeholder, 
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

  return (
    <div
      {...engineProps} // 【关键】：让画布能捕捉到该节点，支持选中和拖拽
      className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和输入框并排
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <AntdInput
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            allowClear={allowClear}
            prefix={prefix}
            suffix={suffix}
            style={{ flex: 1 }}
          />
        </div>
      ) : (
        // 垂直布局：标题在输入框上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <AntdInput
            value={value}
            onChange={(e) => onChange?.(e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            allowClear={allowClear}
            prefix={prefix}
            suffix={suffix}
          />
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessInput.Behavior = createBehavior({
  name: 'BusinessInput',
  selector: (node) => node.componentName === 'BusinessInput',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        // 使用 Schema Factory 定义的 textSchema
        ...textSchema,
      },
    },
  },
});

// Resource 定义
BusinessInput.Resource = createResource({
  icon: 'InputSource',
  title: '单行文本',
  elements: [
    {
      componentName: 'BusinessInput',
      props: {
        title: '单行文本',
        name: `text_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        placeholder: '请输入',
      },
    },
  ],
});
