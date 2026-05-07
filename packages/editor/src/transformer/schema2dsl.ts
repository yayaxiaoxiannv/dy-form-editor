import { COMPONENT_TO_TYPE } from './registry';
import type {
  FormElement,
  TFormBlock,
  TInput,
  TNumberInput,
  TSelect,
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
  TSlotComponent,
  TRate,
} from '@dy-form/components';

// 定义设计器节点的类型
export interface DesignNode {
  id: string;
  componentName: string;
  props?: Record<string, any>;
  children?: DesignNode[];
}

// 所有支持的 DSL 元素类型联合
type DSLElement = TInput | TNumberInput | TSelect | TTextArea | TTime | TDate | TDateRange | TFileUpload | TTable | TTreeSelect | TRadio | TCheckbox | TSwitch | TTransfer | TSlotComponent | TRate | TFormBlock;

/**
 * 核心逻辑：直接从设计器节点（TreeNode）提取业务 DSL
 */
function extractTreeNodeToDSL(node: DesignNode): DSLElement | null {
  const componentName = node.componentName;
  const dslType = COMPONENT_TO_TYPE[componentName];

  if (!dslType) return null;

  const props = node.props || {};

  // 1. 基础属性提取 (从设计器节点的 props 中直接读取)
  const baseElement: FormElement = {
    type: dslType,
    name: props.name || node.id,
    title: props.title || '',
    span: props.span || 24,
    layout: props.layout || 'vertical',
    disabled: props.disabled || false,
    hidden: props.hidden || false,
    placeholder: props.placeholder,
    allowClear: props.allowClear,
  };

  // 合成校验规则：required + requiredMessage → rules
  if (props.required) {
    baseElement.rules = [
      { required: true, message: props.requiredMessage || '此字段为必填项' },
    ];
  }

  if (props.classNames) {
      baseElement.classNames = Array.isArray(props.classNames) ? props.classNames : props.classNames.split(' ');
  }

  // 2. 根据类型提取特有属性
  switch (dslType) {
    case 'text':
      return {
        ...baseElement,
        prefix: props.prefix,
        suffix: props.suffix,
      } as TInput;

    case 'formBlock': {
      // 容器组件：递归处理子节点
      const children: DSLElement[] = [];
      (node.children || []).forEach((child: DesignNode) => {
          const childDSL = extractTreeNodeToDSL(child);
          if (childDSL) {
              children.push(childDSL);
          }
      });
      return {
          ...baseElement,
          children,
      } as TFormBlock;
    }

    case 'number': {
      // number 类型的 required 规则需要 type: 'number'，防止 async-validator 将 0 误判为空值
      const rules = baseElement.rules?.map(rule =>
        rule.required ? { ...rule, type: 'number' as const } : rule
      );
      return {
          ...baseElement,
          min: props.min,
          max: props.max,
          ...(rules ? { rules } : {}),
      } as TNumberInput;
    }

    case 'textArea':
      return {
        ...baseElement,
        rows: props.rows,
      } as TTextArea;

    case 'select':
    case 'radio':
    case 'checkbox':
      return {
          ...baseElement,
          mode: props.mode,
          datasource: props.datasource,
          $datasource: props.$extDatasource || props.$datasource,
          useCheckAll: props.useCheckAll,
      } as TSelect | TRadio | TCheckbox;

    case 'time':
      return {
          ...baseElement,
          format: props.format,
      } as TTime;

    case 'date':
    case 'dateRange':
      return {
          ...baseElement,
          picker: props.picker,
          format: props.format,
      } as TDate | TDateRange;

    case 'table':
      return {
          ...baseElement,
          bordered: props.bordered,
          canInsert: props.canInsert,
          columns: props.columns,
      } as TTable;

    case 'file':
      return {
          ...baseElement,
          multiple: props.multiple,
          accept: props.accept,
          maxCount: props.maxCount,
      } as TFileUpload;

    case 'treeSelect':
      return {
          ...baseElement,
          datasource: props.datasource,
          $datasource: props.$extDatasource || props.$datasource,
      } as TTreeSelect;

    case 'switch':
      return {
          ...baseElement,
          value: props.value,
      } as TSwitch;

    case 'transfer':
      return {
          ...baseElement,
          datasource: props.datasource,
          $datasource: props.$extDatasource || props.$datasource,
          columns: props.columns,
      } as TTransfer;

    case 'slot':
      return {
          ...baseElement,
          component: props.component,
      } as TSlotComponent;

    case 'custom':
      return {
          ...baseElement,
          type: 'custom',
          component: props.component,
      } as unknown as TSlotComponent;

    case 'rate':
      return {
          ...baseElement,
          count: props.count,
          allowHalf: props.allowHalf,
          allowClear: props.allowClear,
          $change: props.$change,
      } as TRate;

    default:
      return baseElement as DSLElement;
  }
}

/**
 * 主入口：将设计器当前树直接转换为业务 DSL 数组
 */
export function transformTreeNodeToDSL(tree: DesignNode): Array<TFormBlock | DSLElement> {
  const dslList: Array<TFormBlock | DSLElement> = [];

  // 设计器的树根通常是 'Form'，我们需要遍历它的子节点
  const rootChildren = tree.children || [];

  rootChildren.forEach((child: DesignNode) => {
    const dslElement = extractTreeNodeToDSL(child);
    if (dslElement) {
      dslList.push(dslElement);
    }
  });

  return dslList;
}
