import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Radio as AntdRadio } from 'antd';
import { optionSchema } from '../schemaFactory';
import './styles.css';

export interface IBusinessRadioProps {
  title?: string;
  name?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  hidden?: boolean;
  datasource?: Array<{ label: string; value: string }>;
  $datasource?: string;
  $change?: string;
  classNames?: string;
}

/**
 * BusinessRadio - 单选框业务组件
 *
 * 基于 Ant Design Radio.Group 实现
 * 支持在 FormBlock 中通过 span 属性配置占位栏数
 * 支持 horizontal/vertical 两种布局模式
 */
export const BusinessRadio: DnFC<IBusinessRadioProps> = (props) => {
  const {
    title,
    span,
    layout,
    value,
    onChange,
    disabled,
    hidden,
    datasource,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  // 如果 hidden 为 true，不渲染任何内容
  if (hidden) {
    return null;
  }

  const renderContent = () => (
    <AntdRadio.Group
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      options={datasource || []}
    />
  );

  return (
    <div
      {...engineProps}
      className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和单选框并排
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1 }}>{renderContent()}</div>
        </div>
      ) : (
        // 垂直布局：标题在单选框上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          {renderContent()}
        </div>
      )}
    </div>
  );
};

// 从 optionSchema 中剔除不适用于 Radio 的属性
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const { mode, showSearch, allowClear, ...radioSchema } = optionSchema;

// Behavior 定义
BusinessRadio.Behavior = createBehavior({
  name: 'BusinessRadio',
  selector: (node) => node.componentName === 'BusinessRadio',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        // 使用剔除后的 schema，只保留适用于 Radio 的属性
        ...radioSchema,
      },
    },
  },
});

// Resource 定义
BusinessRadio.Resource = createResource({
  icon: 'RadioGroupSource',
  title: '单选框',
  elements: [
    {
      componentName: 'BusinessRadio',
      props: {
        title: '单选框',
        name: `radio_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        datasource: [
          { label: '选项一', value: '1' },
          { label: '选项二', value: '2' },
        ],
      },
    },
  ],
});
