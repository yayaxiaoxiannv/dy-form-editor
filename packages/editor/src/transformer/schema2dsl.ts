import { COMPONENT_TO_TYPE } from './registry';
import type { FormElement, TFormBlock } from '@dy-form/components';

/**
 * 核心逻辑：将单个 Formily Schema 节点转换为对应的业务 DSL 对象
 */
function extractNodeToDSL(nodeName: string, schemaNode: any): any | null {
  const componentName = schemaNode['x-component'];
  
  // 如果不是我们注册的业务组件（例如原生的 FormLayout、或者 Designable 附加的虚节点），直接忽略
  const dslType = COMPONENT_TO_TYPE[componentName];
  if (!dslType) return null;

  // Formily 中，用户在右侧面板配置的属性，最终大部分会落在 x-component-props 中
  const componentProps = schemaNode['x-component-props'] || {};
  // 某些 Formily 内置属性可能直接挂在 schema 顶层，例如 title
  const title = schemaNode.title || componentProps.title || '';

  // 1. 提取所有组件共用的基础属性 (对应 FormElement 接口)
  const baseElement: FormElement = {
    type: dslType,
    name: nodeName,
    title: title,
    span: componentProps.span || 24,
    layout: componentProps.layout || 'vertical',
    disabled: schemaNode['x-disabled'] || componentProps.disabled || false,
    hidden: schemaNode['x-hidden'] || componentProps.hidden || false,
    placeholder: componentProps.placeholder,
    allowClear: componentProps.allowClear,
  };

  if (componentProps.classNames) {
      baseElement.classNames = Array.isArray(componentProps.classNames) 
        ? componentProps.classNames 
        : componentProps.classNames.split(' ');
  }

  // 2. 根据不同的 dslType，提取特定组件的独有属性
  switch (dslType) {
    case 'text':
      return {
        ...baseElement,
        prefix: componentProps.prefix,
        suffix: componentProps.suffix,
      };

    case 'formBlock':
      // FormBlock 是一个容器，其子节点在 properties 中
      const children: any[] = [];
      const properties = schemaNode.properties || {};
      for (const [childName, childSchema] of Object.entries(properties)) {
          const childDSL = extractNodeToDSL(childName, childSchema);
          if (childDSL) {
              children.push(childDSL);
          }
      }
      return {
          ...baseElement,
          children,
      } as TFormBlock;

    // 其他组件在后续任务中完善
    default:
      return baseElement;
  }
}

/**
 * 主入口：将 Designable 导出的完整 Schema 转换为业务 DSL 数组
 */
export function transformSchemaToDSL(formilySchema: any): Array<TFormBlock | FormElement> {
  const dslList: Array<TFormBlock | FormElement> = [];

  // Designable 导出的顶级结构通常包含一个 properties 对象，内部存放所有顶级节点
  const properties = formilySchema?.properties || {};

  // 遍历所有顶层节点
  for (const [nodeName, nodeSchema] of Object.entries(properties)) {
    const dslElement = extractNodeToDSL(nodeName, nodeSchema);
    if (dslElement) {
      dslList.push(dslElement);
    }
  }

  return dslList;
}
