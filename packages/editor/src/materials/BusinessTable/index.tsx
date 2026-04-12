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

  if (hidden) return null;

  const antdColumns = (columns || []).map((col) => ({
    title: col.title || '未命名列',
    dataIndex: col.name,
    key: col.name,
    width: col.width,
    render: () => (
      <span style={{ color: '#999' }}>
        [{col.type || 'text'} 控件]
      </span>
    ),
  }));

  const tableKey = JSON.stringify(columns) + String(bordered);

  const renderContent = () => (
    <div style={{ border: bordered ? '1px solid #f0f0f0' : 'none', padding: 8 }}>
      <Table
        key={tableKey}
        columns={antdColumns}
        dataSource={[]}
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

BusinessTable.Behavior = createBehavior({
  name: 'BusinessTable',
  selector: (node) => node.componentName === 'BusinessTable',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...tableSchema,
      },
    },
  },
});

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