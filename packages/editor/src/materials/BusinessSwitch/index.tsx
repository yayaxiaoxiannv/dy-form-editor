import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Switch as AntdSwitch } from 'antd';
import { switchSchema } from './setting';
import './styles.css';

export interface IBusinessSwitchProps {
  id?: string;
  name?: string;
  title?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: boolean;
  onChange?: (value: boolean) => void;
  disabled?: boolean;
  hidden?: boolean;
  classNames?: string;
  $change?: string;
  $valid?: string;
}

/**
 * BusinessSwitch - 开关业务组件
 */
export const BusinessSwitch: DnFC<IBusinessSwitchProps> = (props) => {
  // 分离业务属性和引擎注入的属性
  const {
    title,
    span,
    layout,
    value,
    onChange,
    disabled,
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
      {...engineProps}
      className={`custom-switch-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和开关并排
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <AntdSwitch
            checked={value}
            onChange={onChange}
            disabled={disabled}
          />
        </div>
      ) : (
        // 垂直布局：标题在开关上方
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <AntdSwitch
            checked={value}
            onChange={onChange}
            disabled={disabled}
          />
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessSwitch.Behavior = createBehavior({
  name: 'BusinessSwitch',
  selector: (node) => node.componentName === 'BusinessSwitch',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...switchSchema,
      },
    },
  },
});

// Resource 定义
BusinessSwitch.Resource = createResource({
  icon: 'SwitchSource',
  title: '开关',
  elements: [
    {
      componentName: 'BusinessSwitch',
      props: {
        title: '开关',
        name: `switch_${Math.random().toString(36).substring(2, 8)}`,
        type: 'switch',
        span: 24,
        layout: 'vertical',
      },
    },
  ],
});
