import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Checkbox } from 'antd';
import type { CheckboxChangeEvent } from 'antd/es/checkbox';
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
 *
 * 基于 Ant Design Checkbox.Group 实现
 * 支持多选提交、全选/半选状态管理
 * 作为状态聚合器，在用户点击全选时批量提交所有选项值
 */
export const BusinessCheckbox: DnFC<IBusinessCheckboxProps> = (props) => {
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

  // 如果 hidden 为 true，不渲染任何内容
  if (hidden) {
    return null;
  }

  // 核心机制：提取全量有效 value 集合
  const plainOptions = datasource.map((item) => item.value);

  // 派生状态计算
  const checkedCount = value.length;
  const totalCount = plainOptions.length;
  // 半选状态：有选中的，但没全选
  const indeterminate = checkedCount > 0 && checkedCount < totalCount;
  // 全选状态：有选项，且全部被选中
  const isCheckAll = totalCount > 0 && checkedCount === totalCount;

  // 全选按钮事件劫持
  const onCheckAllChange = (e: CheckboxChangeEvent) => {
    // 如果勾选，提交全量数组；如果取消，提交空数组
    onChange?.(e.target.checked ? plainOptions : []);
  };

  const renderContent = () => (
    <div>
      {/* 基础复选框组 */}
      <Checkbox.Group
        value={value}
        onChange={(checkedValues) => onChange?.(checkedValues as string[])}
        disabled={disabled}
        options={datasource}
      />
    </div>
  );

  return (
    <div
      {...engineProps}
      className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        // 水平布局：标题和复选框组并排，全选按钮与标题同行右对齐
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
        // 垂直布局：标题在复选框组上方，全选按钮右对齐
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
};

// Behavior 定义
BusinessCheckbox.Behavior = createBehavior({
  name: 'BusinessCheckbox',
  selector: (node) => node.componentName === 'BusinessCheckbox',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        // 使用 Schema Factory 定义的 checkboxSchema
        ...checkboxSchema,
      },
    },
  },
});

// Resource 定义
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
        datasource: [
          { label: '选项一', value: '1' },
          { label: '选项二', value: '2' },
          { label: '选项三', value: '3' },
        ],
      },
    },
  ],
});
