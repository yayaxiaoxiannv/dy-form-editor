import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Alert } from 'antd';
import { customSchema } from './setting';
import './styles.css';

export interface IBusinessCustomProps {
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
  datasource?: any;
  $datasource?: string;
  classNames?: string;
  $change?: string;
}

/**
 * BusinessCustom - 自定义业务组件
 */
export const BusinessCustom: DnFC<IBusinessCustomProps> = (props) => {
  const {
    title,
    span,
    layout,
    value, // eslint-disable-line @typescript-eslint/no-unused-vars
    onChange, // eslint-disable-line @typescript-eslint/no-unused-vars
    disabled, // eslint-disable-line @typescript-eslint/no-unused-vars
    hidden,
    component,
    datasource,
    $datasource,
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
      className={`custom-custom-component-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <div style={{ flex: 1, padding: '12px', backgroundColor: '#fafafa', borderRadius: '4px', border: '1px dashed #d9d9d9' }}>
            <Alert
              message={component || '未配置组件'}
              description={
                <div style={{ fontSize: '12px', marginTop: '8px' }}>
                  <div>组件标识：{component || '-'}</div>
                  <div>动态数据源：{$datasource || '-'}</div>
                  <div>静态数据：{datasource ? JSON.stringify(datasource) : '-'}</div>
                  <div style={{ marginTop: '8px', color: '#999' }}>
                    此组件需要在运行时由自定义渲染器处理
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
          <div style={{ padding: '12px', backgroundColor: '#fafafa', borderRadius: '4px', border: '1px dashed #d9d9d9' }}>
            <Alert
              message={component || '未配置组件'}
              description={
                <div style={{ fontSize: '12px', marginTop: '8px' }}>
                  <div>组件标识：{component || '-'}</div>
                  <div>动态数据源：{$datasource || '-'}</div>
                  <div>静态数据：{datasource ? JSON.stringify(datasource) : '-'}</div>
                  <div style={{ marginTop: '8px', color: '#999' }}>
                    此组件需要在运行时由自定义渲染器处理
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
BusinessCustom.Behavior = createBehavior({
  name: 'BusinessCustom',
  selector: (node) => node.componentName === 'BusinessCustom',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...customSchema,
      },
    },
  },
});

// Resource 定义
BusinessCustom.Resource = createResource({
  icon: 'CardSource',
  title: '自定义组件',
  elements: [
    {
      componentName: 'BusinessCustom',
      props: {
        title: '自定义组件',
        name: `custom_${Math.random().toString(36).substring(2, 8)}`,
        type: 'custom',
        span: 24,
        layout: 'vertical',
        component: '',
      },
    },
  ],
});
