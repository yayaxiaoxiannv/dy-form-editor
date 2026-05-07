/**
 * MobileFormDescriptions - 移动端表单只读预览组件
 * 风格：分组卡片 + 字段上下布局（label 在上，value 在下）+ 两列网格排列
 *
 * dataSources 支持两种形式：
 *   - 同步数组：Record<string, KV[]>
 *   - 异步 fetcher：Record<string, (...args: string[]) => Promise<KV[]>>
 * 组件内部统一在 useEffect 中将 fetcher 转为同步缓存，再做 value→label 翻译。
 *
 * fileMap 为异步方法，传入 fileCode 数组，返回文件名数组
 */

import React, { useState, useEffect } from 'react';
import { Table, Tag, Rate } from 'antd';
import { FileOutlined, TableOutlined, InfoCircleOutlined } from '@ant-design/icons';
import type {
  TFormBlock,
  FormElement,
  TTable,
  TTableColumn,
  TOption,
  TRate,
  KV,
} from '../form-type';

/** 单个数据源可以是同步数组，也可以是异步 fetcher */
type DataSourceValue = KV[] | ((...args: string[]) => Promise<KV[]>);

/** fileMap 方法返回的文件项 */
interface FileItem {
  fileCode: string;
  fileName: string;
}

interface MobileFormDescriptionsProps {
  /** 表单 DSL schema */
  schema: Array<TFormBlock | FormElement>;
  /** 表单填写值 */
  values?: Record<string, any>;
  /**
   * 全局数据源映射
   * key 为 $datasource 中的方法名
   * value 可以是同步 KV[] 或异步 fetcher 函数
   */
  dataSources?: Record<string, DataSourceValue>;
  /**
   * 文件详情异步获取方法
   * 传入逗号拼接的 fileCode 字符串，返回文件信息数组（包含 fileCode 和 fileName）
   */
  fileMap?: (fileCodes: string) => Promise<FileItem[]>;
  /**
   * 文件预览方法，由业务端传入
   * 传入时点击文件名调用此方法，不传则降级为纯文本
   */
  previewFile?: (fileCode: string) => void;
}

/** 从已解析的同步数据源映射中查找 $datasource 对应的选项列表 */
function resolveGlobalDatasource(
  $datasource: string | undefined,
  resolvedSources?: Record<string, KV[]>,
): KV[] | undefined {
  if (!$datasource || !resolvedSources) return undefined;
  // 用完整 $datasource 字符串做 key，区分不同参数的调用结果
  return resolvedSources[$datasource];
}

/** 将选项值翻译为可读 label */
function resolveLabel(
  rawValue: any,
  element: FormElement,
  resolvedSources?: Record<string, KV[]>,
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return <span style={{ color: '#bfbfbf' }}>-</span>;
  }

  const optionElement = element as TOption;
  const localDatasource = optionElement.datasource;

  if (Array.isArray(rawValue) && element.type !== 'dateRange') {
    const ds =
      localDatasource ||
      resolveGlobalDatasource(optionElement.$datasource, resolvedSources);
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
  if (optionElement.$datasource && resolvedSources) {
    // 用完整 $datasource 字符串做 key，区分不同参数的调用结果
    const remoteDs =
      resolvedSources[optionElement.$datasource];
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

/** 渲染文件类型值（fileCode → 文件名，点击调用 previewFile） */
function renderFileValue(
  rawValue: string | string[] | undefined,
  resolvedFileMap?: Record<string, string>,
  previewFile?: (fileCode: string) => void,
): React.ReactNode {
  if (!rawValue) return <span style={{ color: '#bfbfbf' }}>-</span>;

  const codes: string[] = Array.isArray(rawValue) ? rawValue : [rawValue];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {codes.map((code) => {
        const name = resolvedFileMap?.[code] || code;

        return (
          <span
            key={code}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontSize: 13,
              color: previewFile ? '#1677ff' : '#333',
              cursor: previewFile ? 'pointer' : undefined,
            }}
            onClick={previewFile ? () => previewFile(code) : undefined}
          >
            <FileOutlined style={{ color: '#1677ff' }} />
            <span>{name}</span>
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
  resolvedSources?: Record<string, KV[]>,
  resolvedFileMap?: Record<string, string>,
  previewFile?: (fileCode: string) => void,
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

      // 文件列：渲染文件名 + 点击预览
      if (col.type === 'file') {
        return renderFileValue(val, resolvedFileMap, previewFile);
      }

      const optionCol = col as TTableColumn & TOption;
      if (optionCol.datasource) {
        const item = optionCol.datasource.find((d) => d.value === val);
        return item?.label || String(val);
      }
      // 远程 $datasource 翻译（使用已解析的同步数组）
      if (optionCol.$datasource && resolvedSources) {
        const remoteDs =
          resolvedSources[optionCol.$datasource];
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

/** 从 schema + values 中收集所有文件字段的 fileCode（去重），包含 table 列中的文件列 */
function collectFileCodes(
  schema: Array<TFormBlock | FormElement>,
  values: Record<string, any>,
): string[] {
  const codes = new Set<string>();

  const processElement = (el: FormElement) => {
    if (el.type === 'file') {
      const raw = values[el.name];
      if (!raw) return;
      const arr: string[] = Array.isArray(raw) ? raw : [raw];
      for (const code of arr) {
        if (code) codes.add(code);
      }
    } else if (el.type === 'table') {
      const tableEl = el as TTable;
      const rows: Record<string, any>[] = Array.isArray(values[el.name]) ? values[el.name] : [];
      for (const col of tableEl.columns || []) {
        if (col.type !== 'file') continue;
        for (const row of rows) {
          const raw = row[col.name];
          if (!raw) continue;
          const arr: string[] = Array.isArray(raw) ? raw : [raw];
          for (const code of arr) {
            if (code) codes.add(code);
          }
        }
      }
    }
  };

  for (const node of schema) {
    if (node.type === 'formBlock') {
      for (const child of (node as TFormBlock).children || []) {
        processElement(child as FormElement);
      }
    } else {
      processElement(node as FormElement);
    }
  }

  return Array.from(codes);
}

/** 解析 $datasource 字符串，返回方法名和参数数组 */
function parseDatasource($datasource: string): { methodName: string; args: string[] } {
  const parts = $datasource.split(',').map((s) => s.trim());
  return { methodName: parts[0], args: parts.slice(1) };
}

/** ------------------------------------------------------------------ *
 *  从 schema 中收集所有用到的 $datasource 完整字符串（去重）
 * ------------------------------------------------------------------ */
function collectDatasourceEntries(
  schema: Array<TFormBlock | FormElement>,
): string[] {
  const entries = new Set<string>();

  const processElement = (el: FormElement) => {
    const opt = el as TOption;
    if (opt.$datasource) {
      entries.add(opt.$datasource);
    }
    if (el.type === 'table') {
      for (const col of (el as TTable).columns || []) {
        const optCol = col as TOption;
        if (optCol.$datasource) {
          entries.add(optCol.$datasource);
        }
      }
    }
  };

  for (const node of schema) {
    if (node.type === 'formBlock') {
      for (const child of (node as TFormBlock).children || []) {
        processElement(child as FormElement);
      }
    } else {
      processElement(node as FormElement);
    }
  }

  return Array.from(entries);
}

/** ------------------------------------------------------------------ *
 *  单字段单元格：label 上，value 下
 * ------------------------------------------------------------------ */
function FieldCell({
  element,
  value,
  resolvedSources,
  resolvedFileMap,
  previewFile,
  fullWidth = false,
}: {
  element: FormElement;
  value: any;
  resolvedSources?: Record<string, KV[]>;
  resolvedFileMap?: Record<string, string>;
  previewFile?: (fileCode: string) => void;
  fullWidth?: boolean;
}) {
  if (element.hidden) return null;

  let displayValue: React.ReactNode;
  if (element.type === 'file') {
    displayValue = renderFileValue(value, resolvedFileMap, previewFile);
  } else if (element.type === 'rate') {
    const rateSchema = element as TRate;
    displayValue = (
      <Rate
        value={value ?? 0}
        disabled
        count={rateSchema.count ?? 5}
        allowHalf={rateSchema.allowHalf ?? false}
        style={{ fontSize: 16 }}
      />
    );
  } else {
    displayValue = resolveLabel(value, element, resolvedSources);
  }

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
  resolvedSources,
  resolvedFileMap,
  previewFile,
}: {
  fields: FormElement[];
  values: Record<string, any>;
  resolvedSources?: Record<string, KV[]>;
  resolvedFileMap?: Record<string, string>;
  previewFile?: (fileCode: string) => void;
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
                {renderTableBlock(field as TTable, values[field.name], resolvedSources, resolvedFileMap, previewFile)}
              </div>
            );
          }

          return (
            <FieldCell
              key={field.name}
              element={field}
              value={values[field.name]}
              resolvedSources={resolvedSources}
              resolvedFileMap={resolvedFileMap}
              previewFile={previewFile}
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
  previewFile,
}: MobileFormDescriptionsProps) {
  // 将异步 fetcher 解析为同步数组的缓存
  const [resolvedSources, setResolvedSources] = useState<Record<string, KV[]>>({});
  // fileCode → 文件名 的解析缓存
  const [resolvedFileMap, setResolvedFileMap] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!dataSources) {
      setResolvedSources({});
      return;
    }

    // 收集 schema 中实际用到的 $datasource 条目（包含方法名+参数），只加载需要的数据源
    const neededEntries = collectDatasourceEntries(schema);

    const result: Record<string, KV[]> = {};
    const promises: Promise<void>[] = [];

    for (const $datasource of neededEntries) {
      const { methodName, args } = parseDatasource($datasource);
      const source = dataSources[methodName];
      if (!source) continue;

      // 用完整 $datasource 字符串做 key，避免不同参数的结果互相覆盖
      const cacheKey = $datasource;

      if (typeof source === 'function') {
        // 异步 fetcher：将 $datasource 中的参数透传给 fetcher
        const p = (source as (...args: string[]) => Promise<KV[]>)(...args)
          .then((data) => {
            result[cacheKey] = Array.isArray(data) ? data : [];
          })
          .catch(() => {
            result[cacheKey] = [];
          });
        promises.push(p);
      } else if (Array.isArray(source)) {
        // 同步数组：直接写入
        result[cacheKey] = source;
      }
    }

    // 等所有 fetcher 完成后统一更新 state
    Promise.all(promises).then(() => {
      setResolvedSources({ ...result });
    });
  }, [dataSources, schema]);

  // 调用 fileMap 异步方法，获取文件名映射
  useEffect(() => {
    if (!fileMap) {
      setResolvedFileMap({});
      return;
    }

    const fileCodes = collectFileCodes(schema, values);
    if (fileCodes.length === 0) {
      setResolvedFileMap({});
      return;
    }

    fileMap(fileCodes.join(','))
      .then((items) => {
        const map: Record<string, string> = {};
        for (const item of items) {
          map[item.fileCode] = item.fileName;
        }
        setResolvedFileMap(map);
      })
      .catch(() => {
        setResolvedFileMap({});
      });
  }, [fileMap, schema, values]);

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
            resolvedSources={resolvedSources}
            resolvedFileMap={resolvedFileMap}
            previewFile={previewFile}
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
            resolvedSources={resolvedSources}
            resolvedFileMap={resolvedFileMap}
            previewFile={previewFile}
          />
        </div>
      ))}
    </div>
  );
}
