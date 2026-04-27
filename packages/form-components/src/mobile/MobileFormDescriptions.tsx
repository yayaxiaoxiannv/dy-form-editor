/**
 * MobileFormDescriptions - 移动端表单只读预览组件
 * 风格：分组卡片 + 字段上下布局（label 在上，value 在下）+ 两列网格排列
 */

import React from 'react';
import { Table, Tag } from 'antd';
import { FileOutlined, TableOutlined, InfoCircleOutlined } from '@ant-design/icons';
import type {
  TFormBlock,
  FormElement,
  TTable,
  TTableColumn,
  TOption,
  KV,
} from '../form-type';

interface MobileFormDescriptionsProps {
  /** 表单 DSL schema */
  schema: Array<TFormBlock | FormElement>;
  /** 表单填写值 */
  values?: Record<string, any>;
  /**
   * 全局数据源映射（用于 $datasource 远程数据源的 value → label 翻译）
   */
  dataSources?: Record<string, KV[]>;
  /**
   * 文件详情映射（用于 fileCode → 文件名/URL 的回显）
   */
  fileMap?: Record<string, { name: string; url?: string }>;
}

/** 从全局数据源映射中解析 $datasource 对应的选项列表 */
function resolveGlobalDatasource(
  $datasource: string | undefined,
  globalDataSources?: Record<string, KV[]>,
): KV[] | undefined {
  if (!$datasource || !globalDataSources) return undefined;
  const methodName = $datasource.split(',')[0];
  return globalDataSources[methodName];
}

/** 将选项值翻译为可读 label */
function resolveLabel(
  rawValue: any,
  element: FormElement,
  globalDataSources?: Record<string, KV[]>,
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return <span style={{ color: '#bfbfbf' }}>-</span>;
  }

  const optionElement = element as TOption;
  const localDatasource = optionElement.datasource;

  if (Array.isArray(rawValue) && element.type !== 'dateRange') {
    const ds =
      localDatasource ||
      resolveGlobalDatasource(optionElement.$datasource, globalDataSources);
    if (ds) {
      const labels = rawValue.map((v: string) => {
        const item = ds.find((d) => d.value === v);
        return item?.label || v;
      });
      return (
        <>
          {labels.map((l: string) => (
            <Tag
              key={l}
              style={{
                marginRight: 4,
                marginBottom: 2,
                borderRadius: 4,
                fontSize: 12,
              }}
            >
              {l}
            </Tag>
          ))}
        </>
      );
    }
    return rawValue.join('、');
  }

  if ((element as any).type === 'switch') {
    return rawValue ? '是' : '否';
  }

  if (localDatasource) {
    const item = localDatasource.find((d) => d.value === rawValue);
    return item?.label || String(rawValue);
  }
  if (optionElement.$datasource && globalDataSources) {
    const remoteDs =
      globalDataSources[optionElement.$datasource.split(',')[0]];
    if (remoteDs) {
      const item = remoteDs.find((d) => d.value === rawValue);
      return item?.label || String(rawValue);
    }
  }

  if ((element as any).type === 'dateRange') {
    if (Array.isArray(rawValue) && rawValue.length === 2) {
      return `${formatDate(rawValue[0])} ~ ${formatDate(rawValue[1])}`;
    }
    return String(rawValue);
  }

  if (
    (element as any).type === 'date' ||
    (element as any).type === 'time'
  ) {
    return formatDate(rawValue);
  }

  return String(rawValue);
}

function formatDate(value: any): string {
  if (!value) return '-';
  if (typeof value === 'string') return value;
  if (value?.format) return value.format('YYYY-MM-DD HH:mm');
  return String(value);
}

/** 渲染文件类型值 */
function renderFileValue(
  rawValue: string | string[] | undefined,
  fileMap?: Record<string, { name: string; url?: string }>,
): React.ReactNode {
  if (!rawValue) return <span style={{ color: '#bfbfbf' }}>-</span>;

  const codes: string[] = Array.isArray(rawValue) ? rawValue : [rawValue];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {codes.map((code) => {
        const fileInfo = fileMap?.[code];
        const name = fileInfo?.name || code;
        const url = fileInfo?.url;

        return (
          <span
            key={code}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13 }}
          >
            <FileOutlined style={{ color: '#1677ff' }} />
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: '#1677ff' }}>
                {name}
              </a>
            ) : (
              <span style={{ color: '#333' }}>{name}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/** 渲染表格数据（全宽独占一行） */
function renderTableBlock(
  element: TTable,
  rawValue: Record<string, any>[] | undefined,
  globalDataSources?: Record<string, KV[]>,
): React.ReactNode {
  if (!Array.isArray(rawValue) || rawValue.length === 0) {
    return <span style={{ color: '#bfbfbf', fontSize: 13 }}>-</span>;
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
      if (optionCol.$datasource && globalDataSources) {
        const remoteDs =
          globalDataSources[optionCol.$datasource.split(',')[0]];
        if (remoteDs) {
          const item = remoteDs.find((d) => d.value === val);
          return item?.label || String(val);
        }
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

/** ------------------------------------------------------------------ *
 *  单字段单元格：label 上，value 下
 * ------------------------------------------------------------------ */
function FieldCell({
  element,
  value,
  globalDataSources,
  fileMap,
  fullWidth = false,
}: {
  element: FormElement;
  value: any;
  globalDataSources?: Record<string, KV[]>;
  fileMap?: Record<string, { name: string; url?: string }>;
  fullWidth?: boolean;
}) {
  if (element.hidden) return null;

  const displayValue =
    element.type === 'file'
      ? renderFileValue(value, fileMap)
      : resolveLabel(value, element, globalDataSources);

  return (
    <div
      style={{
        gridColumn: fullWidth ? '1 / -1' : undefined,
        padding: '12px 0 8px',
        borderBottom: '1px solid #f5f5f5',
      }}
    >
      {/* label */}
      <div
        style={{
          fontSize: 12,
          color: '#8c8c8c',
          marginBottom: 4,
          lineHeight: '18px',
        }}
      >
        {element.title}
      </div>
      {/* value */}
      <div
        style={{
          fontSize: 14,
          color: '#1f1f1f',
          lineHeight: '22px',
          wordBreak: 'break-all',
        }}
      >
        {displayValue}
      </div>
    </div>
  );
}

/** ------------------------------------------------------------------ *
 *  字段组网格（普通字段两列，表格字段全宽）
 * ------------------------------------------------------------------ */
function FieldsGrid({
  fields,
  values,
  globalDataSources,
  fileMap,
}: {
  fields: FormElement[];
  values: Record<string, any>;
  globalDataSources?: Record<string, KV[]>;
  fileMap?: Record<string, { name: string; url?: string }>;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        columnGap: 16,
      }}
    >
      {fields
        .filter((f) => !f.hidden)
        .map((field) => {
          const isFullWidth = field.type === 'table' || field.type === 'textArea' || field.type === 'file';

          if (field.type === 'table') {
            return (
              <div
                key={field.name}
                style={{ gridColumn: '1 / -1', padding: '12px 0 8px', borderBottom: '1px solid #f5f5f5' }}
              >
                <div style={{ fontSize: 12, color: '#8c8c8c', marginBottom: 8 }}>
                  {field.title}
                </div>
                {renderTableBlock(field as TTable, values[field.name], globalDataSources)}
              </div>
            );
          }

          return (
            <FieldCell
              key={field.name}
              element={field}
              value={values[field.name]}
              globalDataSources={globalDataSources}
              fileMap={fileMap}
              fullWidth={isFullWidth}
            />
          );
        })}
    </div>
  );
}

/** ------------------------------------------------------------------ *
 *  分组标题
 * ------------------------------------------------------------------ */
function SectionTitle({ title, icon }: { title: string; icon?: React.ReactNode }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 15,
        fontWeight: 600,
        color: '#1f1f1f',
        marginBottom: 4,
      }}
    >
      {icon && (
        <span style={{ color: '#1677ff', fontSize: 16, lineHeight: 1 }}>{icon}</span>
      )}
      <span>{title}</span>
    </div>
  );
}

/** 根据 block 的名称/标题推测一个图标（可扩展） */
function guessBlockIcon(block: TFormBlock, index: number): React.ReactNode {
  const title = (block.title || '').toLowerCase();
  if (title.includes('财务') || title.includes('金额') || title.includes('费用') || title.includes('finance')) {
    return <TableOutlined />;
  }
  // 其他分组用 InfoCircleOutlined
  return index === 0 ? <InfoCircleOutlined /> : <InfoCircleOutlined />;
}

/** ------------------------------------------------------------------ *
 *  MobileFormDescriptions 主组件
 * ------------------------------------------------------------------ */
export function MobileFormDescriptions({
  schema,
  values = {},
  dataSources,
  fileMap,
}: MobileFormDescriptionsProps) {
  // 收集顶层字段和 formBlock 分区
  const topLevelFields: FormElement[] = [];
  const sections: Array<{ block: TFormBlock; children: FormElement[] }> = [];

  for (const node of schema) {
    if (node.type === 'formBlock') {
      sections.push({
        block: node as TFormBlock,
        children: (node as TFormBlock).children || [],
      });
    } else {
      const element = node as FormElement;
      if (element.hidden) continue;
      topLevelFields.push(element);
    }
  }

  if (topLevelFields.length === 0 && sections.length === 0) {
    return (
      <div
        className="mobile_dy_form"
        style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}
      >
        暂无数据
      </div>
    );
  }

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: '4px 16px 0',
    marginBottom: 12,
    boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
    overflow: 'hidden',
  };

  return (
    <div
      className="mobile_dy_form"
      style={{ backgroundColor: '#f7f8fa', minHeight: '100%', padding: '12px 12px 24px' }}
    >
      {/* 顶层字段（无分组标题的字段，放在第一个卡片） */}
      {topLevelFields.length > 0 && (
        <div style={cardStyle}>
          <FieldsGrid
            fields={topLevelFields}
            values={values}
            globalDataSources={dataSources}
            fileMap={fileMap}
          />
        </div>
      )}

      {/* FormBlock 分区 */}
      {sections.map(({ block, children }, index) => (
        <div key={block.name} style={cardStyle}>
          {block.title && (
            <div style={{ paddingTop: 12, paddingBottom: 4, borderBottom: '1px solid #f0f0f0', marginBottom: 0 }}>
              <SectionTitle title={block.title} icon={guessBlockIcon(block, index)} />
            </div>
          )}
          <FieldsGrid
            fields={children}
            values={values}
            globalDataSources={dataSources}
            fileMap={fileMap}
          />
        </div>
      ))}
    </div>
  );
}
