/**
 * FormDescriptions - PC 端表单只读预览组件
 * 基于 Ant Design Descriptions 展示已填写的表单数据
 */

import { Descriptions, Table, Tag } from 'antd';
import { FileOutlined } from '@ant-design/icons';
import type {
  TFormBlock,
  FormElement,
  TTable,
  TTableColumn,
  TOption,
  KV,
} from '../form-type';

interface FormDescriptionsProps {
  /** 表单 DSL schema */
  schema: Array<TFormBlock | FormElement>;
  /** 表单填写值（字段名 → 值的映射） */
  values?: Record<string, any>;
  /** 列数，默认 3 */
  column?: number;
  /** bordered 模式，默认 true */
  bordered?: boolean;
  /**
   * 全局数据源映射（用于 $datasource 远程数据源的 value → label 翻译）
   * key 为 $datasource 中的方法名，value 为该数据源的选项列表
   */
  dataSources?: Record<string, KV[]>;
  /**
   * 文件详情映射（用于 fileCode → 文件名/URL 的回显）
   * key 为 fileCode，value 为 FileItem
   */
  fileMap?: Record<string, { name: string; url?: string }>;
}

/**
 * 将选项值翻译为可读 label
 * 优先从本地 datasource 查找，其次从全局 dataSources 查找
 */
function resolveLabel(
  rawValue: any,
  element: FormElement,
  globalDataSources?: Record<string, KV[]>,
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return '-';
  }

  const optionElement = element as TOption;
  const localDatasource = optionElement.datasource;

  // 多选：checkbox / select multiple
  if (Array.isArray(rawValue) && element.type !== 'dateRange') {
    const ds = localDatasource || resolveGlobalDatasource(optionElement.$datasource, globalDataSources);
    if (ds) {
      const labels = rawValue.map((v: string) => {
        const item = ds.find((d) => d.value === v);
        return item?.label || v;
      });
      return labels.map((l: string) => <Tag key={l}>{l}</Tag>);
    }
    return rawValue.join('、');
  }

  // switch 类型
  if ((element as any).type === 'switch') {
    return rawValue ? '是' : '否';
  }

  // 选项类型：从 datasource 中翻译（本地优先，远程兜底）
  if (localDatasource) {
    const item = localDatasource.find((d) => d.value === rawValue);
    return item?.label || String(rawValue);
  }
  if (optionElement.$datasource && globalDataSources) {
    const remoteDs = globalDataSources[optionElement.$datasource.split(',')[0]];
    if (remoteDs) {
      const item = remoteDs.find((d) => d.value === rawValue);
      return item?.label || String(rawValue);
    }
  }

  // 日期范围类型
  if ((element as any).type === 'dateRange') {
    if (Array.isArray(rawValue) && rawValue.length === 2) {
      return `${formatDate(rawValue[0])} ~ ${formatDate(rawValue[1])}`;
    }
    return String(rawValue);
  }

  // 日期类型
  if ((element as any).type === 'date' || (element as any).type === 'time') {
    return formatDate(rawValue);
  }

  return String(rawValue);
}

/**
 * 从全局数据源映射中解析 $datasource 对应的选项列表
 */
function resolveGlobalDatasource(
  $datasource: string | undefined,
  globalDataSources?: Record<string, KV[]>,
): KV[] | undefined {
  if (!$datasource || !globalDataSources) return undefined;
  const methodName = $datasource.split(',')[0];
  return globalDataSources[methodName];
}

/**
 * 格式化日期/时间为可读字符串
 */
function formatDate(value: any): string {
  if (!value) return '-';
  if (typeof value === 'string') return value;
  if (value?.format) return value.format('YYYY-MM-DD HH:mm:ss');
  return String(value);
}

/**
 * 渲染文件类型值（fileCode → 文件名/链接）
 */
function renderFileValue(
  rawValue: string | string[] | undefined,
  fileMap?: Record<string, { name: string; url?: string }>,
): React.ReactNode {
  if (!rawValue) return '-';

  const codes: string[] = Array.isArray(rawValue) ? rawValue : [rawValue];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {codes.map((code) => {
        const fileInfo = fileMap?.[code];
        const name = fileInfo?.name || code;
        const url = fileInfo?.url;

        return (
          <span key={code} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <FileOutlined />
            {url ? (
              <a href={url} target="_blank" rel="noopener noreferrer">{name}</a>
            ) : (
              <span>{name}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}

/**
 * 渲染表格类型数据（用 Table 展示）
 */
function renderTableValue(
  element: TTable,
  rawValue: Record<string, any>[] | undefined,
  globalDataSources?: Record<string, KV[]>,
): React.ReactNode {
  if (!Array.isArray(rawValue) || rawValue.length === 0) {
    return '-';
  }

  const columns = (element.columns || []).map((col) => ({
    title: col.title || col.name,
    dataIndex: col.name,
    key: col.name,
    width: col.width,
    render: (_: any, record: Record<string, any>) => {
      const val = record[col.name];
      if (val === undefined || val === null || val === '') return '-';
      // 本地 datasource 翻译
      const optionCol = col as TTableColumn & TOption;
      if (optionCol.datasource) {
        const item = optionCol.datasource.find((d) => d.value === val);
        return item?.label || String(val);
      }
      // 远程 $datasource 翻译
      if (optionCol.$datasource && globalDataSources) {
        const remoteDs = globalDataSources[optionCol.$datasource.split(',')[0]];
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

/**
 * FormDescriptions 主组件
 */
export function FormDescriptions({
  schema,
  values = {},
  column = 3,
  bordered = true,
  dataSources,
  fileMap,
}: FormDescriptionsProps) {
  // 分离 formBlock 和普通字段
  const sections: Array<{
    block: TFormBlock;
    items: Array<{ key: string; label: string; children: React.ReactNode; span?: number }>;
  }> = [];

  // 收集非 formBlock 的顶层字段
  const topLevelItems: Array<{ key: string; label: string; children: React.ReactNode; span?: number }> = [];

  for (const node of schema) {
    if (node.type === 'formBlock') {
      const block = node as TFormBlock;
      const blockItems: Array<{ key: string; label: string; children: React.ReactNode; span?: number }> = [];

      for (const child of block.children || []) {
        if ((child as FormElement).hidden) continue;
        const element = child as FormElement;
        const rawValue = values[element.name];

        // 文件类型：显示文件名/链接
        if (element.type === 'file') {
          blockItems.push({
            key: element.name,
            label: element.title,
            children: renderFileValue(rawValue, fileMap),
            span: 3,
          });
          continue;
        }

        // 表格类型特殊处理
        if (element.type === 'table') {
          blockItems.push({
            key: element.name,
            label: element.title,
            children: renderTableValue(element as TTable, rawValue, dataSources),
            span: 3,
          });
          continue;
        }

        let descSpan: number | undefined;
        if (element.span === 8) descSpan = 1;
        else if (element.span === 12 || element.span === 16) descSpan = 2;
        else descSpan = 3;

        blockItems.push({
          key: element.name,
          label: element.title,
          children: resolveLabel(rawValue, element, dataSources),
          span: descSpan,
        });
      }

      sections.push({ block, items: blockItems });
    } else {
      const element = node as FormElement;
      if (element.hidden) continue;
      const rawValue = values[element.name];

      // 文件类型
      if (element.type === 'file') {
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: renderFileValue(rawValue, fileMap),
          span: 3,
        });
        continue;
      }

      // 表格类型特殊处理
      if (element.type === 'table') {
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: renderTableValue(element as TTable, rawValue, dataSources),
          span: 3,
        });
        continue;
      }

      let descSpan: number | undefined;
      if (element.span === 8) descSpan = 1;
      else if (element.span === 12 || element.span === 16) descSpan = 2;
      else descSpan = 3;

      topLevelItems.push({
        key: element.name,
        label: element.title,
        children: resolveLabel(rawValue, element, dataSources),
        span: descSpan,
      });
    }
  }

  return (
    <div className="form-descriptions-wrapper">
      {/* 顶层字段 */}
      {topLevelItems.length > 0 && (
        <Descriptions
          title=""
          bordered={bordered}
          column={column}
          size="small"
          style={{ marginBottom: 24 }}
        >
          {topLevelItems.map((item) => (
            <Descriptions.Item key={item.key} label={item.label} span={item.span}>
              {item.children}
            </Descriptions.Item>
          ))}
        </Descriptions>
      )}

      {/* FormBlock 分区 */}
      {sections.map(({ block, items }) => (
        <Descriptions
          key={block.name}
          title={block.title}
          bordered={bordered}
          column={column}
          size="small"
          style={{ marginBottom: 24 }}
        >
          {items.map((item) => (
            <Descriptions.Item key={item.key} label={item.label} span={item.span}>
              {item.children}
            </Descriptions.Item>
          ))}
        </Descriptions>
      ))}

      {/* 空状态 */}
      {topLevelItems.length === 0 && sections.length === 0 && (
        <div style={{ textAlign: 'center', color: '#999', padding: '40px 0' }}>
          暂无数据
        </div>
      )}
    </div>
  );
}
