/**
 * FormDescriptions - PC 端表单只读预览组件
 * 基于 Ant Design Descriptions 展示已填写的表单数据
 */

import { Descriptions, Table, Tag } from 'antd';
import type {
  TFormBlock,
  FormElement,
  TTable,
  TTableColumn,
  TOption,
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
  /** 全局数据源映射（用于将 value 翻译为 label） */
  dataSources?: Record<string, Array<{ label: string; value: string }>>;
}

/**
 * 将选项值翻译为可读 label
 * 支持单值和多值（数组）
 */
function resolveLabel(
  rawValue: any,
  element: FormElement
): React.ReactNode {
  if (rawValue === undefined || rawValue === null || rawValue === '') {
    return '-';
  }

  const optionElement = element as TOption;
  const datasource = optionElement.datasource;

  if (Array.isArray(rawValue)) {
    // 多选：checkbox / select multiple
    if (datasource) {
      const labels = rawValue.map((v: string) => {
        const item = datasource.find((d) => d.value === v);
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

  // 选项类型：从 datasource 中翻译
  if (datasource) {
    const item = datasource.find((d) => d.value === rawValue);
    return item?.label || String(rawValue);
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
 * 格式化日期/时间为可读字符串
 */
function formatDate(value: any): string {
  if (!value) return '-';
  if (typeof value === 'string') return value;
  if (value?.format) return value.format('YYYY-MM-DD HH:mm:ss');
  return String(value);
}

/**
 * 渲染表格类型数据（用 Table 展示）
 */
function renderTableValue(element: TTable, rawValue: Record<string, any>[] | undefined): React.ReactNode {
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
      // 尝试从 datasource 翻译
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
 * FormDescriptions 主组件
 */
export function FormDescriptions({
  schema,
  values = {},
  column = 3,
  bordered = true,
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

        // 表格类型特殊处理
        if (element.type === 'table') {
          blockItems.push({
            key: element.name,
            label: element.title,
            children: renderTableValue(element as TTable, rawValue),
            span: 3, // 表格占满整行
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
          children: resolveLabel(rawValue, element),
          span: descSpan,
        });
      }

      sections.push({ block, items: blockItems });
    } else {
      const element = node as FormElement;
      if (element.hidden) continue;
      const rawValue = values[element.name];

      // 表格类型特殊处理
      if (element.type === 'table') {
        topLevelItems.push({
          key: element.name,
          label: element.title,
          children: renderTableValue(element as TTable, rawValue),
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
        children: resolveLabel(rawValue, element),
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
