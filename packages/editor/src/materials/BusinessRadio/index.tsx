import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Radio as AntdRadio } from 'antd';
import { optionSchema } from '../schemaFactory';
import { observer } from '@formily/react';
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
export const BusinessRadio: DnFC<IBusinessRadioProps> = observer((props: IBusinessRadioProps) => {
  const {
    title,
    span,
    layout,
    value,
    onChange,
    disabled,
    hidden,
    datasource = [],
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  // 如果 hidden 为 true，不渲染任何内容
  if (hidden) {
    return null;
  }

  // 防崩与占位：清洗 ArrayItems 产生的空对象
  // 必须保证提供给 Antd 的每一项都有明确的 string 类型 value
  const safeDatasource = (datasource || []).map((item, index) => {
    const safeLabel = item?.label !== undefined && item.label !== '' ? item.label : `未命名选项 ${index + 1}`;
    const safeValue = item?.value !== undefined && item.value !== '' ? item.value : `__empty_val_${index}`;
    return { label: String(safeLabel), value: String(safeValue) };
  });

  const renderContent = () => (
    <AntdRadio.Group
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      disabled={disabled}
      options={safeDatasource}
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
}) as unknown as DnFC<IBusinessRadioProps>;

// Behavior 定义
BusinessRadio.Behavior = createBehavior({
  name: 'BusinessRadio',
  selector: (node) => node.componentName === 'BusinessRadio',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        basicGroup: optionSchema.basicGroup,
        dataGroup: optionSchema.dataGroup,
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
        datasource: [],
      },
    },
  ],
});
