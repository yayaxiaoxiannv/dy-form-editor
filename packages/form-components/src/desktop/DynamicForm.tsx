/**
 * DynamicForm 桌面端渲染引擎
 * 基于 Ant Design V4 Form 组件
 */

import { Form, Button } from 'antd';
import { get } from 'lodash-es';
import { FormTypeRender } from './registry';
import type { FormElement, TFormBlock, FormEvents, FormEventContext, DataSourceFetchers, KV } from '../form-type';

// 自定义组件映射类型
export interface CustomComponents {
  [componentName: string]: React.ComponentType<any>;
}

interface DynamicFormProps {
  schema: Array<TFormBlock | FormElement>;
  defaultValues?: Record<string, any>;
  events?: FormEvents;
  dataSources?: DataSourceFetchers;
  customComponents?: CustomComponents;
  onSubmit: (data: Record<string, any>) => void;
}

export const DynamicForm = ({
  schema,
  defaultValues,
  events,
  dataSources,
  customComponents,
  onSubmit,
}: DynamicFormProps) => {
  const [form] = Form.useForm();

  // 封装事件上下文工具
  const eventContext: FormEventContext = {
    form,
    getValue: (path: string) => {
      const allValues = form.getFieldsValue(true);
      return get(allValues, path);
    },
    setValue: (path: string, value: any) => {
      const namePath = path.includes('.') ? path.split('.') : [path];
      form.setFieldValue(namePath, value);
    },
  };

  /**
   * 递归渲染节点
   */
  const renderNode = (node: TFormBlock | FormElement) => {
    // 处理 custom 类型组件
    if (node.type === 'custom') {
      const customNode = node as FormElement & { component?: string };
      const componentName = customNode.component;
      
      // 从 customComponents 中查找组件
      if (componentName && customComponents) {
        const CustomComponent = customComponents[componentName];
        if (CustomComponent) {
          // 找到组件，进行渲染
          const namePath = node.name.includes('.')
            ? node.name.split('.')
            : [node.name];
          
          return (
            <Form.Item
              key={node.name}
              name={namePath}
              label={node.title}
              hidden={node.hidden}
              className={node.span ? `form-item-span span-${node.span}` : ''}
            >
              <CustomComponent schema={node} />
            </Form.Item>
          );
        }
        // 未找到组件，静默跳过（不渲染，不报错）
        return null;
      }
      // 没有传入 customComponents，静默跳过
      return null;
    }
    
    const Component = FormTypeRender[node.type];

    // 未找到注册组件
    if (!Component) {
      console.warn(`[DynamicForm] 未找到类型为 "${node.type}" 的组件渲染器`);
      return null;
    }

    // 容器组件：直接渲染并传递 renderNode 继续递归
    if (node.type === 'formBlock') {
      return (
        <Component
          key={node.name}
          schema={node}
          renderNode={renderNode}
        />
      );
    }

    // 普通输入组件
    const elementNode = node as FormElement;
    const namePath = elementNode.name.includes('.')
      ? elementNode.name.split('.')
      : [elementNode.name];

    // 提取校验规则
    const rules: any[] = elementNode.rules
      ?.map((rule: any) => ({
        required: rule.required,
        message: rule.message,
        pattern: rule.pattern,
        min: rule.min,
        max: rule.max,
        len: rule.len,
      }))
      .filter((r: any) => r.required || r.pattern || r.min || r.max || r.len) || [];

    // 处理远程数据源
    let dataSourceFetcher: (() => Promise<KV[]>) | undefined;
    if ('$datasource' in elementNode && elementNode.$datasource && dataSources) {
      const fetcherKey = elementNode.$datasource as string;
      if (dataSources[fetcherKey]) {
        dataSourceFetcher = dataSources[fetcherKey];
      }
    }

    return (
      <Form.Item
        key={elementNode.name}
        name={namePath}
        label={elementNode.title}
        hidden={elementNode.hidden}
        rules={rules}
        className={elementNode.span ? `form-item-span span-${elementNode.span}` : ''}
      >
        <Component
          schema={elementNode}
          eventContext={eventContext}
          events={events}
          dataSourceFetcher={dataSourceFetcher}
          dataSourceFetchers={dataSources}
        />
      </Form.Item>
    );
  };

  return (
    <div className="desktop_dy_form">
      <Form
        form={form}
        initialValues={defaultValues}
        onFinish={onSubmit}
        layout="horizontal"
        labelCol={{ span: 6 }}
        wrapperCol={{ span: 18 }}
      >
        {schema.map(renderNode)}

        {/* 提交按钮区域 */}
        <div className="form-submit-area">
          <Form.Item wrapperCol={{ offset: 6, span: 18 }}>
            <Button type="primary" htmlType="submit">
              提交表单
            </Button>
            <Button htmlType="button" onClick={() => form.resetFields()} style={{ marginLeft: 8 }}>
              重置
            </Button>
          </Form.Item>
        </div>
      </Form>
    </div>
  );
};
