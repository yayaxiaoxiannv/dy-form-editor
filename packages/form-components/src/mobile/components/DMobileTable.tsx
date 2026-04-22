/**
 * DMobileTable 移动端表格组件
 * 卡片式布局，参考 bak/form-components/DTable.tsx 实现
 * 每行数据显示为一个卡片，支持增删操作
 */

import { FormTypeRender } from '../../desktop/registry';
import type { TTable, TTableColumn, FormEventContext, FormEvents, DataSourceFetchers } from '../../form-type';

interface DMobileTableProps {
  value?: Record<string, any>[];
  onChange?: (value: Record<string, any>[]) => void;
  schema: TTable;
  eventContext?: FormEventContext;
  events?: FormEvents;
  dataSourceFetchers?: DataSourceFetchers;
}

export const DMobileTable = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
  dataSourceFetchers,
}: DMobileTableProps) => {
  const rows = value || [];

  // 添加行
  const handleAddRow = () => {
    const newData = [...rows, {}];
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 删除行
  const handleDeleteRow = (index: number) => {
    const newData = [...rows];
    newData.splice(index, 1);
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 单元格变更
  const handleCellChange = (rowIndex: number, columnName: string, newValue: any) => {
    const newData = [...rows];
    newData[rowIndex] = {
      ...newData[rowIndex],
      [columnName]: newValue,
    };
    onChange?.(newData);

    // 触发联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](newData, eventContext);
    }
  };

  // 检查字段是否必填
  const isRequired = (column: TTableColumn) => {
    return column.rules?.some((r) => r.required) || false;
  };

  return (
    <div className="mobile-table-container">
      {/* 计数徽章 */}
      {rows.length > 0 && (
        <div className="table-count-badge">
          <h3 className="table-title">
            {schema.title}
          </h3>
          <span className="count-badge">
            {rows.length} 项
          </span>
        </div>
      )}

      {/* 卡片列表 */}
      {rows.map((_, rowIndex) => (
        <div
          key={rowIndex}
          className="table-card"
        >
          {/* 删除按钮 (右上角) */}
          <div
            className="table-delete-btn"
            onClick={() => handleDeleteRow(rowIndex)}
          >
            ×
          </div>

          {/* 子表单内容区 - 强制垂直布局 */}
          <div className="table-fields">
            {schema.columns.map((column) => {
              const Component = FormTypeRender[column.type] || FormTypeRender['text'];
              const columnWithDatasource = column as any;

              // 获取远程数据源 fetcher
              // $datasource 格式：'方法名' 或 '方法名,参数1,参数2,...'
              let dataSourceFetcher: (() => Promise<any>) | undefined;
              if (columnWithDatasource.$datasource && dataSourceFetchers) {
                const [fetcherKey, ...args] = (columnWithDatasource.$datasource as string).split(',').map(s => s.trim());
                const fetcher = dataSourceFetchers[fetcherKey];
                if (fetcher) {
                  dataSourceFetcher = () => fetcher(...args);
                }
              }

              return (
                <div key={column.name} className="table-field">
                  <label className="field-label">
                    {isRequired(column) && (
                      <span className="required-mark">*</span>
                    )}
                    {column.title}
                  </label>
                  <div className="field-value">
                    <Component
                      schema={{
                        ...column,
                        name: `${column.name}_${rowIndex}`,
                      }}
                      value={rows[rowIndex]?.[column.name]}
                      onChange={(val: any) => handleCellChange(rowIndex, column.name, val)}
                      eventContext={eventContext}
                      events={events}
                      dataSourceFetcher={dataSourceFetcher}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* 添加按钮 */}
      {schema.canInsert !== false && (
        <button
          type="button"
          onClick={handleAddRow}
          className="table-add-btn"
        >
          <i className="fas fa-plus-circle"></i>
          <span>添加{schema.title || '明细'}</span>
        </button>
      )}
    </div>
  );
};
