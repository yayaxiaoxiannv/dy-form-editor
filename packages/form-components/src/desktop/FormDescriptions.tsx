/**
 * FormDescriptions - PC 端表单只读预览组件
 * 基于 Ant Design Descriptions 展示已填写的表单数据
 *
 * dataSources 支持两种形式：
 *   - 同步数组：Record<string, KV[]>
 *   - 异步 fetcher：Record<string, (...args: string[]) => Promise<KV[]>>
 * 组件内部统一在 useEffect 中将 fetcher 转为同步缓存，再做 value→label 翻译。
 *
 * fileMap 为异步方法，传入 fileCode 数组，返回文件名数组
 */

import { useState, useEffect } from 'react';
import { Descriptions, Table, Tag, Rate } from 'antd';
import { FileOutlined } from '@ant-design/icons';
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
   * 点击文件名时调用此方法，传入 fileCode
   */
  previewFile?: (fileCode: string) => void;
}

/**
 * 将选项值翻译为可读 label
 * 优先从本地 datasource 查找，其次从全局 dataSources（已解析为同步数组）查找
 */
function resolveLabel(
  rawValue: any,
  element: FormElement,
  resolvedSources?: Record<string, KV[]>,
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return '-';
  }

  const optionElement = element as TOption;
  const localDatasource = optionElement.datasource;

  // 多选：checkbox / select multiple
  if (Array.isArray(rawValue) && element.type !== 'dateRange') {
    const ds = localDatasource || resolveGlobalDatasource(optionElement.$datasource, resolvedSources);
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
  if (optionElement.$datasource && resolvedSources) {
    // 用完整 $datasource 字符串做 key，区分不同参数的调用结果
    const remoteDs = resolvedSources[optionElement.$datasource];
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
 * 从已解析的同步数据源映射中查找 $datasource 对应的选项列表
 */
function resolveGlobalDatasource(
  $datasource: string | undefined,
  resolvedSources?: Record<string, KV[]>,
): KV[] | undefined {
  if (!$datasource || !resolvedSources) return undefined;
  // 用完整 $datasource 字符串做 key，区分不同参数的调用结果
  return resolvedSources[$datasource];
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
 * 渲染文件类型值（fileCode → 文件名，点击调用 previewFile）
 */
function renderFileValue(
  rawValue: string | string[] | undefined,
  resolvedFileMap?: Record<string, string>,
  previewFile?: (fileCode: string) => void,
): React.ReactNode {
  if (!rawValue) return '-';

  const codes: string[] = Array.isArray(rawValue) ? rawValue : [rawValue];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {codes.map((code) => {
        const name = resolvedFileMap?.[code] || code;

        return (
          <span
            key={code}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: previewFile ? 'pointer' : undefined }}
            onClick={previewFile ? () => previewFile(code) : undefined}
          >
            <FileOutlined />
            <span>{name}</span>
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
  resolvedSources?: Record<string, KV[]>,
  resolvedFileMap?: Record<string, string>,
  previewFile?: (fileCode: string) => void,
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

      // 文件列：渲染文件名 + 点击预览
      if (col.type === 'file') {
        return renderFileValue(val, resolvedFileMap, previewFile);
      }

      // 本地 datasource 翻译
      const optionCol = col as TTableColumn & TOption;
      if (optionCol.datasource) {
        const item = optionCol.datasource.find((d) => d.value === val);
        return item?.label || String(val);
      }
      // 远程 $datasource 翻译（使用已解析的同步数组）
      if (optionCol.$datasource && resolvedSources) {
        const remoteDs = resolvedSources[optionCol.$datasource];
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
 * 从 schema + values 中收集所有文件字段的 fileCode（去重），包含 table 列中的文件列
 */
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
      // 扫描 table 行数据中文件列的 fileCode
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

/**
 * 解析 $datasource 字符串，返回方法名和参数数组
 * 格式：'getData,param1,param2' → { methodName: 'getData', args: ['param1', 'param2'] }
 */
function parseDatasource($datasource: string): { methodName: string; args: string[] } {
  const parts = $datasource.split(',').map((s) => s.trim());
  return { methodName: parts[0], args: parts.slice(1) };
}

/**
 * 从 schema 中收集所有用到的 $datasource 完整字符串（去重）
 * 返回的是原始 $datasource 值（如 'getData,param1'），以保留参数信息
 */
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
  previewFile,
}: FormDescriptionsProps) {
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

    // 收集 schema 中所有文件字段的 fileCode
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
        let descSpan: number | undefined;
        if (element.span === 8) descSpan = 1;
        else if (element.span === 12 || element.span === 16) descSpan = 2;
        else descSpan = 3;

        // 评分类型
        if (element.type === 'rate') {
          const rateSchema = element as TRate;
          blockItems.push({
            key: element.name,
            label: element.title,
            children: <Rate value={rawValue ?? 0} disabled count={rateSchema.count ?? 5} allowHalf={rateSchema.allowHalf ?? false} />,
            span: descSpan,
          });
          continue;
        }

        // 文件类型：显示文件名/链接
        if (element.type === 'file') {
          blockItems.push({
            key: element.name,
            label: element.title,
            children: renderFileValue(rawValue, resolvedFileMap, previewFile),
            span: 3,
          });
          continue;
        }

        // 表格类型特殊处理
        if (element.type === 'table') {
          blockItems.push({
            key: element.name,
            label: element.title,
            children: renderTableValue(element as TTable, rawValue, resolvedSources, resolvedFileMap, previewFile),
            span: 3,
          });
          continue;
        }

        blockItems.push({
          key: element.name,
          label: element.title,
          children: resolveLabel(rawValue, element, resolvedSources),
          span: descSpan,
        });
      }

      sections.push({ block, items: blockItems });
    } else {
      const element = node as FormElement;
      if (element.hidden) continue;
      const rawValue = values[element.name];
      let descSpan: number | undefined;
      if (element.span === 8) descSpan = 1;
      else if (element.span === 12 || element.span === 16) descSpan = 2;
      else descSpan = 3;

      // 评分类型
      if (element.type === 'rate') {
        const rateSchema = element as TRate;
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: <Rate value={rawValue ?? 0} disabled count={rateSchema.count ?? 5} allowHalf={rateSchema.allowHalf ?? false} />,
          span: descSpan,
        });
        continue;
      }

      // 文件类型
      if (element.type === 'file') {
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: renderFileValue(rawValue, resolvedFileMap, previewFile),
          span: 3,
        });
        continue;
      }

      // 表格类型特殊处理
      if (element.type === 'table') {
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: renderTableValue(element as TTable, rawValue, resolvedSources, resolvedFileMap, previewFile),
          span: 3,
        });
        continue;
      }

      topLevelItems.push({
        key: element.name,
        label: element.title,
        children: resolveLabel(rawValue, element, resolvedSources),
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
