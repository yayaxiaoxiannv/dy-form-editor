import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Input as AntdInput } from 'antd';
import './styles.css';

export interface ICustomInputProps {
  id?: string;
  name?: string;
  title?: string;
  placeholder?: string;
  span?: number;
  value?: string;
  onChange?: (value: string) => void;
}

/**
 * CustomInput - 示例子组件，演示 span 配置功能
 *
 * 支持在 FormBlock 中通过 span 属性配置占位栏数
 * PC 端：8/12/24 三种 span 值
 * 移动端：通过 CSS 媒体查询自动调整为 12 或 24
 */
export const CustomInput: DnFC<ICustomInputProps> = (props) => {
  // 分离业务属性和引擎注入的属性（engineProps 包含 data-designer-node-id 等）
  const { id, name, title, placeholder, span, value, onChange, ...engineProps } = props as any;
  const spanClass = `grid-item-span-${span || 24}`;

  return (
    <div
      {...engineProps} // 【关键】：让画布能捕捉到该节点，支持选中和拖拽
      className={`custom-input-wrapper ${spanClass}`}
    >
      <AntdInput
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder || '请输入'}
      />
    </div>
  );
};

CustomInput.Behavior = createBehavior({
  name: 'CustomInput',
  selector: (node) => node.componentName === 'CustomInput',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        id: {
          title: '节点 ID',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
        name: {
          title: '字段名 (Name)',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
        title: {
          title: '标题',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
        placeholder: {
          title: '占位符',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
        span: {
          title: '占据栏数',
          type: 'number',
          enum: [
            { label: '8 栏 (33%)', value: 8 },
            { label: '12 栏 (50%)', value: 12 },
            { label: '24 栏 (100%)', value: 24 },
          ],
          default: 24,
          'x-decorator': 'FormItem',
          'x-component': 'Select',
        },
      },
    },
  },
});

CustomInput.Resource = createResource({
  icon: 'InputSource',
  title: '文本输入',
  elements: [
    {
      componentName: 'CustomInput',
      props: {
        placeholder: '请输入',
        span: 24,
      },
    },
  ],
});
