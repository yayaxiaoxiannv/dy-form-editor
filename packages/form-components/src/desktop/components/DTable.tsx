/**
 * DTable 桌面端表格组件
 * 基于 Ant Design V4 Table 组件封装
 * 支持可编辑行、动态增删、远程数据源
 */

import { Table, Button, Space } from 'antd';
import { useState, useEffect } from 'react';
import { FormTypeRender } from '../registry';
import type { TTable, TTableColumn, FormEventContext, FormEvents, DataSourceFetchers } from '../../form-type';

interface DTableProps {
  value?: Record<string, any>[];
  onChange?: (value: Record<string, any>[]) => void;
  schema: TTable;
  eventContext?: FormEventContext;
  events?: FormEvents;
  dataSourceFetchers?: DataSourceFetchers;
}

export const DTable = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
  dataSourceFetchers,
}: DTableProps) => {
  const [data, setData] = useState<Record<string, any>[]>(value || []);

  // 同步外部 value 变化
  useEffect(() => {
    if (value !== data) {
      setData(value || []);
    }
  }, [value]);

  // 添加行
  const handleAddRow = () => {
    const newData = [...data, {}];
    setData(newData);
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 删除行
  const handleDeleteRow = (index: number) => {
    const newData = [...data];
    newData.splice(index, 1);
    setData(newData);
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 单元格变更
  const handleCellChange = (rowIndex: number, columnName: string, newValue: any) => {
    const newData = [...data];
    newData[rowIndex] = {
      ...newData[rowIndex],
      [columnName]: newValue,
    };
    setData(newData);
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 渲染可编辑单元格
  const renderEditableCell = (column: TTableColumn, rowIndex: number) => {
    const Component = FormTypeRender[column.type] || FormTypeRender['text'];
    const columnSchema = {
      ...column,
      name: `${column.name}_${rowIndex}`, // 唯一标识
    };

    // 获取远程数据源 fetcher
    // $datasource 格式：'方法名' 或 '方法名,参数1,参数2,...'
    let dataSourceFetcher: (() => Promise<any>) | undefined;
    const columnWithDatasource = column as any;
    if (columnWithDatasource.$datasource && dataSourceFetchers) {
      const [fetcherKey, ...args] = (columnWithDatasource.$datasource as string).split(',').map(s => s.trim());
      const fetcher = dataSourceFetchers[fetcherKey];
      if (fetcher) {
        dataSourceFetcher = () => fetcher(...args);
      }
    }

    return (
      <Component
        schema={columnSchema}
        value={data[rowIndex]?.[column.name]}
        onChange={(val: any) => handleCellChange(rowIndex, column.name, val)}
        eventContext={eventContext}
        events={events}
        dataSourceFetcher={dataSourceFetcher}
      />
    );
  };

  // 构建表格列
  const columns = schema.columns.map((column) => ({
    title: column.title,
    dataIndex: column.name,
    key: column.name,
    width: column.width,
    render: (_: any, __: any, index: number) => renderEditableCell(column, index),
  }));

  // 添加操作列
  columns.push({
    title: '操作',
    dataIndex: 'action',
    key: 'action',
    width: 80,
    render: (_: any, __: any, index: number) => (
      <Space size="small">
        <Button
          type="link"
          danger
          size="small"
          onClick={() => handleDeleteRow(index)}
        >
          删除
        </Button>
      </Space>
    ),
  });

  return (
    <div className="desktop-table-container">
      <Table
        columns={columns}
        dataSource={data}
        rowKey={(_record, index) => `row-${index}`}
        pagination={false}
        bordered={schema.bordered}
        size="middle"
        scroll={{ x: 'max-content' }}
      />

      {schema.canInsert !== false && (
        <Button
          type="dashed"
          onClick={handleAddRow}
          style={{ width: '100%', marginTop: '16px' }}
          icon={<span>+</span>}
        >
          添加{schema.title || '行'}
        </Button>
      )}
    </div>
  );
};
