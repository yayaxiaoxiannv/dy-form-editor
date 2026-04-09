import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import './styles.css';

export interface IFormBlockProps {
  id?: string;
  name?: string;
  title?: string;
  children?: React.ReactNode;
}

/**
 * FormBlock - 基于 CSS Grid 的 24 栏布局容器组件
 *
 * 支持 PC 端和移动端响应式布局，支持无限嵌套
 * 暴露配置项：id, name, title
 */
export const FormBlock: DnFC<IFormBlockProps> = (props) => {
  // 分离业务属性和引擎注入的属性（engineProps 包含 data-designer-node-id 等）
  const { id, name, title, children, ...engineProps } = props as any;

  return (
    <div
      {...engineProps} // 【关键】：将 data-designer-node-id 等底层属性挂载到 DOM，让画布能识别节点
      id={id}
      data-name={name}
      className="form-block-container"
    >
      {/* 标题区 */}
      {title && (
        <div className="form-block-title">
          {title}
        </div>
      )}

      {/* 内容区：24 栏网格引擎 */}
      <div className="form-block-grid">
        {children}
      </div>
    </div>
  );
};

FormBlock.Behavior = createBehavior({
  name: 'FormBlock',
  selector: (node) => node.componentName === 'FormBlock',
  designerProps: {
    // 允许作为容器被拖入其他组件，支持无限嵌套
    droppable: true,
    // 允许接收子节点
    isContainer: true,
    // 允许拖拽到画布
    cloneable: true,
    // 仅暴露 id, name, title 三个属性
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
          title: '区块标题 (Title)',
          type: 'string',
          'x-decorator': 'FormItem',
          'x-component': 'Input',
        },
      },
    },
  },
});

FormBlock.Resource = createResource({
  icon: 'CardSource',
  title: 'FormBlock',
  elements: [
    {
      componentName: 'FormBlock',
      props: {
        title: '新建业务区块',
        name: `block_${Math.random().toString(36).substring(2, 8)}`,
      },
      children: [],
    },
  ],
});
