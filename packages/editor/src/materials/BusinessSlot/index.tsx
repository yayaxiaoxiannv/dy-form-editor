import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Alert } from 'antd';
import { slotSchema } from './setting';
import './styles.css';

export interface IBusinessSlotProps {
  id?: string;
  name?: string;
  title?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: any;
  onChange?: (value: any) => void;
  disabled?: boolean;
  hidden?: boolean;
  component?: string;
  classNames?: string;
}

/**
 * BusinessSlot - 插槽组件
 * 在设计器中展示占位符，运行时由外部通过 slotComponents 注入真实组件
 * 外部组件接口：{ value: any; onChange: (val: any) => void }
 */
export const BusinessSlot: DnFC<IBusinessSlotProps> = (props) => {
  const {
    title,
    span,
    layout,
    hidden,
    component,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) {
    return null;
  }

  return (
    <div
      {...engineProps}
      className={`custom-slot-component-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1, padding: '12px', backgroundColor: '#f0f5ff', borderRadius: '4px', border: '1px dashed #597ef7' }}>
            <Alert
              message={component ? `插槽: ${component}` : '未配置插槽组件'}
              description={
                <div style={{ fontSize: '12px', marginTop: '8px' }}>
                  <div>组件标识：{component || '-'}</div>
                  <div style={{ marginTop: '8px', color: '#999' }}>
                    运行时通过 slotComponents 注入，组件接口：&#123; value, onChange &#125;
                  </div>
                </div>
              }
              type="info"
              showIcon
            />
          </div>
        </div>
      ) : (
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <div style={{ padding: '12px', backgroundColor: '#f0f5ff', borderRadius: '4px', border: '1px dashed #597ef7' }}>
            <Alert
              message={component ? `插槽: ${component}` : '未配置插槽组件'}
              description={
                <div style={{ fontSize: '12px', marginTop: '8px' }}>
                  <div>组件标识：{component || '-'}</div>
                  <div style={{ marginTop: '8px', color: '#999' }}>
                    运行时通过 slotComponents 注入，组件接口：&#123; value, onChange &#125;
                  </div>
                </div>
              }
              type="info"
              showIcon
            />
          </div>
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessSlot.Behavior = createBehavior({
  name: 'BusinessSlot',
  selector: (node) => node.componentName === 'BusinessSlot',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...slotSchema,
      },
    },
  },
});

// Resource 定义
BusinessSlot.Resource = createResource({
  icon: 'CardSource',
  title: '插槽组件',
  elements: [
    {
      componentName: 'BusinessSlot',
      props: {
        title: '插槽组件',
        name: `slot_${Math.random().toString(36).substring(2, 8)}`,
        type: 'slot',
        span: 24,
        layout: 'vertical',
        component: '',
      },
    },
  ],
});
