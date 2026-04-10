import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Table, Button } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { tableSchema } from '../schemaFactory';
import './styles.css';

export interface IBusinessTableProps {
  title?: string;
  name?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  bordered?: boolean;
  canInsert?: boolean;
  columns?: Array<{
    title?: string;
    name?: string;
    width?: number;
    type?: 'text' | 'select' | 'date';
    datasource?: Array<{ label: string; value: string }>;
  }>;
  disabled?: boolean;
  hidden?: boolean;
  classNames?: string;
}

/**
 * BusinessTable - 数据表格业务组件
 *
 * 基于 Ant Design Table 实现
 * 采用非容器元素模式 (droppable: false)
 * 通过属性面板的 ArrayItems 编排列配置
 */
export const BusinessTable: DnFC<IBusinessTableProps> = (props) => {
  const {
    title,
    span,
    bordered,
    canInsert,
    columns,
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

  // 将配置项中的 columns 转换为 Antd Table 需要的 columns 结构
  const antdColumns = (columns || []).map((col) => ({
    title: col.title || '未命名列',
    dataIndex: col.name,
    key: col.name,
    width: col.width,
    // 画布中的占位渲染：告诉用户这里是什么控件
    render: () => (
      <span style={{ color: '#999' }}>
        [{col.type || 'text'} 控件]
      </span>
    ),
  }));

  // 使用 key 强制 Table 在 columns 变化时重新渲染
  // 使用 JSON.stringify 确保列内容（不仅仅是数量）变化时触发更新
  const tableKey = JSON.stringify(columns) + String(bordered);

  const renderContent = () => (
    <div style={{ border: bordered ? '1px solid #f0f0f0' : 'none', padding: 8 }}>
      <Table
        key={tableKey}
        columns={antdColumns}
        dataSource={[]} // 编排态无需真实数据
        bordered={bordered}
        pagination={false}
        locale={{ emptyText: '表格预览数据区' }}
      />
      {canInsert && (
        <Button
          type="dashed"
          block
          icon={<PlusOutlined />}
          style={{ marginTop: 8 }}
          disabled={disabled}
        >
          新增一行
        </Button>
      )}
    </div>
  );

  return (
    <div
      {...engineProps}
      className={`custom-input-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      <div style={{ marginBottom: 8, fontWeight: 'bold' }}>{title}</div>
      {renderContent()}
    </div>
  );
};

// Behavior 定义
BusinessTable.Behavior = createBehavior({
  name: 'BusinessTable',
  selector: (node) => node.componentName === 'BusinessTable',
  designerProps: {
    // 明确声明为非容器元素
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        // 使用 Schema Factory 定义的 tableSchema
        ...tableSchema,
      },
    },
  },
});

// Resource 定义
BusinessTable.Resource = createResource({
  icon: 'ArrayTableSource',
  title: '数据表格',
  elements: [
    {
      componentName: 'BusinessTable',
      props: {
        title: '数据表格',
        name: `table_${Math.random().toString(36).substring(2, 8)}`,
        span: 24,
        layout: 'vertical',
        bordered: true,
        canInsert: true,
        columns: [],
      },
    },
  ],
});
