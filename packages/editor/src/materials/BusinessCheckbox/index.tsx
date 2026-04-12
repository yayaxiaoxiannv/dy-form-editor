import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Checkbox } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
import { observer } from '@formily/react';
import { checkboxSchema } from '../schemaFactory';
import './styles.css';

export interface IBusinessCheckboxProps {
  title?: string;
  name?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  disabled?: boolean;
  hidden?: boolean;
  datasource?: Array<{ label: string; value: string }>;
  useCheckAll?: boolean;
  value?: string[];
  onChange?: (value: string[]) => void;
  classNames?: string;
}

/**
 * BusinessCheckbox - 复选框业务组件
 */
export const BusinessCheckbox: DnFC<IBusinessCheckboxProps> = observer((props: IBusinessCheckboxProps) => {
  const {
    title,
    span,
    layout,
    disabled,
    hidden,
    datasource = [],
    useCheckAll,
    value = [],
    onChange,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) return null;

  const safeDatasource = datasource.map((item, index) => {
    const safeLabel = item?.label !== undefined && item.label !== '' ? item.label : `未命名选项 ${index + 1}`;
    const safeValue = item?.value !== undefined && item.value !== '' ? item.value : `__empty_val_${index}`;
    return { label: String(safeLabel), value: String(safeValue) };
  });

  const plainOptions = safeDatasource.map((item) => item.value);
  const checkedCount = value.length;
  const totalCount = plainOptions.length;
  const indeterminate = checkedCount > 0 && checkedCount < totalCount;
  const isCheckAll = totalCount > 0 && checkedCount === totalCount;

  const onCheckAllChange = (e: CheckboxChangeEvent) => {
    onChange?.(e.target.checked ? plainOptions : []);
  };

  const renderContent = () => (
      <div>
        <Checkbox.Group
            value={value}
            onChange={(checkedValues) => onChange?.(checkedValues as string[])}
            disabled={disabled}
            options={safeDatasource}
        />
      </div>
  );

  return (
      <div
          {...engineProps}
          className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
      >
        {layout === 'horizontal' ? (
            <div style={{ display: 'flex', alignItems: 'flex-start', marginBottom: 8 }}>
              <span style={{ width: 100, marginRight: 8, paddingTop: 4 }}>{title}</span>
              <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {renderContent()}
                {useCheckAll && totalCount > 0 && (
                    <Checkbox
                        indeterminate={indeterminate}
                        onChange={onCheckAllChange}
                        checked={isCheckAll}
                        disabled={disabled}
                    >
                      全选
                    </Checkbox>
                )}
              </div>
            </div>
        ) : (
            <div style={{ marginBottom: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontWeight: 500 }}>{title}</span>
                {useCheckAll && totalCount > 0 && (
                    <Checkbox
                        indeterminate={indeterminate}
                        onChange={onCheckAllChange}
                        checked={isCheckAll}
                        disabled={disabled}
                    >
                      全选
                    </Checkbox>
                )}
              </div>
              {renderContent()}
            </div>
        )}
      </div>
  );
}) as unknown as DnFC<IBusinessCheckboxProps>;

BusinessCheckbox.Behavior = createBehavior({
  name: 'BusinessCheckbox',
  selector: (node) => node.componentName === 'BusinessCheckbox',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...checkboxSchema,
      },
    },
  },
});

BusinessCheckbox.Resource = createResource({
  icon: 'CheckboxGroupSource',
  title: '复选框',
  elements: [
    {
      componentName: 'BusinessCheckbox',
      props: {
        title: '复选框',
        name: `checkbox_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        useCheckAll: false,
        datasource: [],
      },
    },
  ],
});
