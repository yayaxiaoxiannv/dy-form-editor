import { TYPE_TO_COMPONENT } from './registry';
import type {
  TFormBlock,
  TInput,
  TNumberInput,
  TSelect,
  TPersonSelect,
  TTextArea,
  TTime,
  TDate,
  TDateRange,
  TFileUpload,
  TTable,
  TTreeSelect,
  TRadio,
  TCheckbox,
  TSwitch,
  TTransfer,
  TCustomComponent,
} from '@dy-form/components';

// 所有支持的 DSL 元素类型联合
type DSLElement = TInput | TNumberInput | TSelect | TPersonSelect | TTextArea | TTime | TDate | TDateRange | TFileUpload | TTable | TTreeSelect | TRadio | TCheckbox | TSwitch | TTransfer | TCustomComponent;

/**
 * Formily Schema 字段配置接口
 */
interface FormilyFieldSchema {
  type: 'object' | 'string' | 'number' | 'boolean' | 'array' | 'void';
  title?: string;
  'x-decorator'?: string;
  'x-component'?: string;
  'x-component-props'?: Record<string, any>;
  'x-decorator-props'?: Record<string, any>;
  'x-visible'?: boolean;
  'x-rules'?: Array<Record<string, any>>;
  properties?: Record<string, FormilyFieldSchema>;
  [key: string]: any;
}

/**
 * 提取基础属性（所有 DSL 元素共有）
 */
function extractBaseProps(element: DSLElement | TFormBlock): Record<string, any> {
  const baseProps: Record<string, any> = {
    title: element.title || '',
    name: element.name,
  };

  // 安全访问可能存在的属性
  const maybeProps = ['disabled', 'placeholder', 'allowClear', 'hidden', 'classNames', 'rules', 'span', 'layout'];
  for (const prop of maybeProps) {
    if (prop in element) {
      baseProps[prop] = (element as any)[prop];
    }
  }

  return baseProps;
}

/**
 * 将单个 DSL 元素转换为 Formily Schema 字段
 * @param element - DSL 表单元素
 * @returns Formily Schema 对象
 */
function extractFormElement(element: DSLElement | TFormBlock): FormilyFieldSchema {
  const componentName = TYPE_TO_COMPONENT[element.type];

  if (!componentName) {
    console.warn(`[dsl2schema] 不支持的组件类型：${element.type}`);
    return {} as FormilyFieldSchema;
  }

  const baseProps = extractBaseProps(element);

  // 1. 基础 Schema 结构
  // FormBlock 是容器组件，不需要 FormItem 包裹
  const isContainer = element.type === 'formBlock';
  
  const baseSchema: FormilyFieldSchema = {
    type: 'object',
    title: baseProps.title,
    'x-decorator': isContainer ? undefined : 'FormItem',
    'x-component': componentName,
    'x-component-props': {
      name: baseProps.name,
      title: baseProps.title,
      disabled: baseProps.disabled,
      placeholder: baseProps.placeholder,
      allowClear: baseProps.allowClear,
    },
    'x-decorator-props': isContainer ? undefined : {
      span: baseProps.span || 24,
      layout: baseProps.layout || 'vertical',
    },
  };

  // 处理 hidden 属性
  if (baseProps.hidden) {
    baseSchema['x-visible'] = false;
  }

  // 处理 classNames
  if (baseProps.classNames && baseProps.classNames.length > 0) {
    baseSchema['x-decorator-props']!.classNames = baseProps.classNames.join(' ');
  }

  // 2. 根据类型添加特有属性
  switch (element.type) {
    case 'text': {
      const el = element as TInput;
      if (el.prefix) baseSchema['x-component-props']!.prefix = el.prefix;
      if (el.suffix) baseSchema['x-component-props']!.suffix = el.suffix;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      if (el.$valid) baseSchema['x-component-props']!.$valid = el.$valid;
      break;
    }

    case 'formBlock': {
      const formBlock = element as TFormBlock;
      const childrenSchema: Record<string, FormilyFieldSchema> = {};
      (formBlock.children || []).forEach((child, index) => {
        const childSchema = extractFormElement(child);
        if (Object.keys(childSchema).length > 0) {
          childrenSchema[`field_${index}_${child.name}`] = childSchema;
        }
      });

      if (Object.keys(childrenSchema).length > 0) {
        baseSchema.properties = childrenSchema;
      }

      if (formBlock.$change) baseSchema['x-component-props']!.$change = formBlock.$change;
      if (formBlock.$valid) baseSchema['x-component-props']!.$valid = formBlock.$valid;
      break;
    }

    case 'number': {
      const el = element as TNumberInput;
      if (el.min !== undefined) baseSchema['x-component-props']!.min = el.min;
      if (el.max !== undefined) baseSchema['x-component-props']!.max = el.max;
      break;
    }

    case 'textArea': {
      const el = element as TTextArea;
      if (el.rows !== undefined) baseSchema['x-component-props']!.rows = el.rows;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      if (el.$valid) baseSchema['x-component-props']!.$valid = el.$valid;
      break;
    }

    case 'select':
    case 'radio':
    case 'checkbox': {
      const el = element as TSelect | TRadio | TCheckbox;
      if (el.mode) baseSchema['x-component-props']!.mode = el.mode;
      if (el.datasource) baseSchema['x-component-props']!.datasource = el.datasource;
      if (el.$datasource) baseSchema['x-component-props']!.$datasource = el.$datasource;
      if ('useCheckAll' in el) {
        baseSchema['x-component-props']!.useCheckAll = (el as TCheckbox).useCheckAll;
      }
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'personSelect': {
      const el = element as TPersonSelect;
      if (el.mode) baseSchema['x-component-props']!.mode = el.mode;
      if (el.deps) baseSchema['x-component-props']!.deps = el.deps;
      baseSchema['x-component-props']!.$datasource = 'GET_PERSONS';
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'time': {
      const el = element as TTime;
      if (el.format) baseSchema['x-component-props']!.format = el.format;
      if (el.allowClear !== undefined) baseSchema['x-component-props']!.allowClear = el.allowClear;
      break;
    }

    case 'date':
    case 'dateRange': {
      const el = element as TDate | TDateRange;
      if (el.picker) baseSchema['x-component-props']!.picker = el.picker;
      if (el.format) baseSchema['x-component-props']!.format = el.format;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'table': {
      const el = element as TTable;
      if (el.bordered !== undefined) baseSchema['x-component-props']!.bordered = el.bordered;
      if (el.canInsert !== undefined) baseSchema['x-component-props']!.canInsert = el.canInsert;
      if (el.columns) baseSchema['x-component-props']!.columns = el.columns;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'file': {
      const el = element as TFileUpload;
      if (el.multiple !== undefined) baseSchema['x-component-props']!.multiple = el.multiple;
      if (el.accept) baseSchema['x-component-props']!.accept = el.accept;
      if (el.maxCount !== undefined) baseSchema['x-component-props']!.maxCount = el.maxCount;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'treeSelect': {
      const el = element as TTreeSelect;
      if (el.datasource) baseSchema['x-component-props']!.datasource = el.datasource;
      if (el.$datasource) baseSchema['x-component-props']!.$datasource = el.$datasource;
      break;
    }

    case 'switch': {
      const el = element as TSwitch;
      if (el.value !== undefined) baseSchema['x-component-props']!.value = el.value;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      break;
    }

    case 'transfer': {
      const el = element as TTransfer;
      if (el.datasource) baseSchema['x-component-props']!.datasource = el.datasource;
      if (el.$datasource) baseSchema['x-component-props']!.$datasource = el.$datasource;
      if (el.columns) baseSchema['x-component-props']!.columns = el.columns;
      break;
    }

    case 'custom': {
      const el = element as TCustomComponent;
      if (el.component) baseSchema['x-component-props']!.component = el.component;
      if (el.datasource) baseSchema['x-component-props']!.datasource = el.datasource;
      if (el.$datasource) baseSchema['x-component-props']!.$datasource = el.$datasource;
      if (el.$change) baseSchema['x-component-props']!.$change = el.$change;
      if (el.$valid) baseSchema['x-component-props']!.$valid = el.$valid;
      break;
    }
  }

  // 3. 处理校验规则
  if (baseProps.rules && baseProps.rules.length > 0) {
    baseSchema['x-rules'] = baseProps.rules.map((rule: any) => {
      const ruleObj: any = {};
      for (const [key, value] of Object.entries(rule)) {
        if (key !== 'message') {
          ruleObj[key] = value;
        }
      }
      ruleObj.message = rule.message;
      return ruleObj;
    });
  }

  return baseSchema;
}

/**
 * 将 DSL 数组转换为完整的 Formily JSON Schema
 * @param dslList - 业务 DSL 数组
 * @returns Formily JSON Schema 对象
 */
export function transformDSLToSchema(dslList: Array<DSLElement | TFormBlock>): Record<string, FormilyFieldSchema> {
  const schema: Record<string, FormilyFieldSchema> = {};

  dslList.forEach((element, index) => {
    const fieldSchema = extractFormElement(element);
    if (Object.keys(fieldSchema).length > 0) {
      const fieldName = `field_${index}_${element.name}`;
      schema[fieldName] = fieldSchema;
    }
  });

  return schema;
}
