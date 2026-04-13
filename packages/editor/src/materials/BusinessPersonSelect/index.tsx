import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Select as AntdSelect } from 'antd';
import { personSelectSchema } from './setting';
import './styles.css';

export interface IBusinessPersonSelectProps {
  title?: string;
  name?: string;
  placeholder?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  mode?: 'single' | 'multiple';
  showSearch?: boolean;
  value?: string | string[];
  onChange?: (value: string | string[]) => void;
  disabled?: boolean;
  allowClear?: boolean;
  hidden?: boolean;
  deps?: string;
  $datasource?: string;
  $change?: string;
  classNames?: string;
}

/**
 * BusinessPersonSelect - 部门人员选择业务组件
 */
export const BusinessPersonSelect: DnFC<IBusinessPersonSelectProps> = (props) => {
  const {
    title,
    span,
    layout,
    mode,
    showSearch,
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

  const antdMode = mode === 'multiple' ? 'multiple' : undefined;

  const renderContent = () => (
    <AntdSelect
      style={{ width: '100%' }}
      value={value}
      onChange={onChange}
      placeholder={placeholder || '请选择人员'}
      mode={antdMode}
      showSearch={showSearch}
      allowClear={allowClear}
      disabled={disabled}
      options={[]}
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

BusinessPersonSelect.Behavior = createBehavior({
  name: 'BusinessPersonSelect',
  selector: (node) => node.componentName === 'BusinessPersonSelect',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...personSelectSchema,
      },
    },
  },
});

BusinessPersonSelect.Resource = createResource({
  icon: 'SelectSource',
  title: '部门人员选择',
  elements: [
    {
      componentName: 'BusinessPersonSelect',
      props: {
        title: '部门人员选择',
        name: `personSelect_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        mode: 'single',
        deps: '',
      },
    },
  ],
});
