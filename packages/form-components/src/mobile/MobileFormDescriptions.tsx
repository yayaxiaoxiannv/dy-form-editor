/**
 * FormDescriptions - 移动端表单只读预览组件
 * 卡片式布局，适合移动端展示已填写的表单数据
 */

import { Table, Tag } from 'antd';
import type {
  TFormBlock,
  FormElement,
  TTable,
  TTableColumn,
  TOption,
} from '../form-type';

interface MobileFormDescriptionsProps {
  /** 表单 DSL schema */
  schema: Array<TFormBlock | FormElement>;
  /** 表单填写值 */
  values?: Record<string, any>;
}

/**
 * 将选项值翻译为可读 label
 */
function resolveLabel(
  rawValue: any,
  element: FormElement
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return <span style={{ color: '#ccc' }}>-</span>;
  }

  const optionElement = element as TOption;
  const datasource = optionElement.datasource;

  if (Array.isArray(rawValue)) {
    if (datasource) {
      const labels = rawValue.map((v: string) => {
        const item = datasource.find((d) => d.value === v);
        return item?.label || v;
      });
      return <>{labels.map((l: string) => <Tag key={l} style={{ marginRight: 4 }}>{l}</Tag>)}</>;
    }
    return rawValue.join('、');
  }

  if ((element as any).type === 'switch') {
    return rawValue ? '是' : '否';
  }

  if (datasource) {
    const item = datasource.find((d) => d.value === rawValue);
    return item?.label || String(rawValue);
  }

  if ((element as any).type === 'dateRange') {
    if (Array.isArray(rawValue) && rawValue.length === 2) {
      return `${formatDate(rawValue[0])} ~ ${formatDate(rawValue[1])}`;
    }
    return String(rawValue);
  }

  if ((element as any).type === 'date' || (element as any).type === 'time') {
    return formatDate(rawValue);
  }

  return String(rawValue);
}

function formatDate(value: any): string {
  if (!value) return '-';
  if (typeof value === 'string') return value;
  if (value?.format) return value.format('YYYY-MM-DD HH:mm:ss');
  return String(value);
}

/**
 * 渲染表格数据
 */
function renderTableValue(element: TTable, rawValue: Record<string, any>[] | undefined): React.ReactNode {
  if (!Array.isArray(rawValue) || rawValue.length === 0) {
    return <span style={{ color: '#ccc' }}>-</span>;
  }

  const columns = (element.columns || []).map((col) => ({
    title: col.title || col.name,
    dataIndex: col.name,
    key: col.name,
    width: col.width,
    render: (_: any, record: Record<string, any>) => {
      const val = record[col.name];
      if (val === undefined || val === null || val === '') return '-';
      const optionCol = col as TTableColumn & TOption;
      if (optionCol.datasource) {
        const item = optionCol.datasource.find((d) => d.value === val);
        return item?.label || String(val);
      }
      if (typeof val === 'boolean') return val ? '是' : '否';
      if (Array.isArray(val)) return val.join('、');
      return String(val);
    },
  }));

  return (
    <Table
      columns={columns}
      dataSource={rawValue}
      rowKey={(_record, index) => `row-${index}`}
      pagination={false}
      bordered={element.bordered}
      size="small"
      scroll={{ x: 'max-content' }}
    />
  );
}

/**
 * 渲染单个字段行（移动端上下布局）
 */
function renderFieldRow(element: FormElement, value: any) {
  if (element.hidden) return null;

  if (element.type === 'table') {
    return (
      <div key={element.name} style={{ marginBottom: 16 }}>
        <div style={{ fontWeight: 500, marginBottom: 8, color: '#333' }}>{element.title}</div>
        {renderTableValue(element as TTable, value)}
      </div>
    );
  }

  return (
    <div key={element.name} style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      padding: '10px 0',
      borderBottom: '1px solid #f0f0f0',
    }}>
      <span style={{
        color: '#666',
        fontSize: 14,
        flexShrink: 0,
        marginRight: 12,
        minWidth: 80,
      }}>
        {element.title}
      </span>
      <span style={{
        color: '#333',
        fontSize: 14,
        textAlign: 'right',
        wordBreak: 'break-all',
      }}>
        {resolveLabel(value, element)}
      </span>
    </div>
  );
}

/**
 * MobileFormDescriptions 主组件
 */
export function MobileFormDescriptions({
  schema,
  values = {},
}: MobileFormDescriptionsProps) {
  // 收集顶层字段和 formBlock 分区
  const topLevelFields: FormElement[] = [];
  const sections: Array<{ block: TFormBlock; children: FormElement[] }> = [];

  for (const node of schema) {
    if (node.type === 'formBlock') {
      sections.push({ block: node as TFormBlock, children: (node as TFormBlock).children || [] });
    } else {
      const element = node as FormElement;
      if (element.hidden) continue;
      topLevelFields.push(element);
    }
  }

  if (topLevelFields.length === 0 && sections.length === 0) {
    return (
      <div className="mobile_dy_form" style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>
        暂无数据
      </div>
    );
  }

  return (
    <div className="mobile_dy_form">
      {/* 顶层字段 */}
      {topLevelFields.length > 0 && (
        <div style={{
          backgroundColor: '#fff',
          borderRadius: 8,
          padding: '0 16px',
          marginBottom: 16,
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          {topLevelFields.map((field) => renderFieldRow(field, values[field.name]))}
        </div>
      )}

      {/* FormBlock 分区 */}
      {sections.map(({ block, children }) => (
        <div key={block.name} style={{
          backgroundColor: '#fff',
          borderRadius: 8,
          padding: '12px 16px',
          marginBottom: 16,
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          {block.title && (
            <div style={{
              fontSize: 15,
              fontWeight: 600,
              color: '#1f1f1f',
              marginBottom: 8,
              paddingBottom: 8,
              borderBottom: '1px solid #f0f0f0',
            }}>
              {block.title}
            </div>
          )}
          {children.map((child) => renderFieldRow(child, values[child.name]))}
        </div>
      ))}
    </div>
  );
}
