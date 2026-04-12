import { COMPONENT_TO_TYPE } from './registry';
import type { FormElement, TFormBlock } from '@dy-form/components';

/**
 * 核心逻辑：直接从设计器节点（TreeNode）提取业务 DSL
 */
function extractTreeNodeToDSL(node: any): any | null {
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
      };

    case 'formBlock':
      // 容器组件：递归处理子节点
      const children: any[] = [];
      (node.children || []).forEach((child: any) => {
          const childDSL = extractTreeNodeToDSL(child);
          if (childDSL) {
              children.push(childDSL);
          }
      });
      return {
          ...baseElement,
          children,
      } as TFormBlock;

    case 'select':
    case 'radio':
    case 'checkbox':
      return {
          ...baseElement,
          mode: props.mode,
          datasource: props.datasource,
          $datasource: props.$datasource,
          useCheckAll: props.useCheckAll,
      };

    case 'date':
    case 'dateRange':
      return {
          ...baseElement,
          picker: props.picker,
          format: props.format,
      };

    case 'table':
      return {
          ...baseElement,
          bordered: props.bordered,
          canInsert: props.canInsert,
          columns: props.columns,
      };

    default:
      return baseElement;
  }
}

/**
 * 主入口：将设计器当前树直接转换为业务 DSL 数组
 */
export function transformTreeNodeToDSL(tree: any): Array<TFormBlock | FormElement> {
  const dslList: Array<TFormBlock | FormElement> = [];

  // 设计器的树根通常是 'Form'，我们需要遍历它的子节点
  const rootChildren = tree.children || [];

  rootChildren.forEach((child: any) => {
    const dslElement = extractTreeNodeToDSL(child);
    if (dslElement) {
      dslList.push(dslElement);
    }
  });

  return dslList;
}
