/**
 * DynamicForm 桌面端渲染引擎
 * 基于 Ant Design V4 Form 组件
 */

import {forwardRef, useImperativeHandle, useState} from 'react';
import {Col, Form, Row} from 'antd';
import {get} from 'lodash-es';
import {FormTypeRender} from './registry';
import type {
    DataSourceFetchers,
    DynamicFormRef,
    FormElement,
    FormEventContext,
    FormEvents,
    FormSchema,
    KV,
    SchemaPatch,
    TFormBlock,
    TSlotComponent
} from '../form-type';

// 插槽组件映射类型：外部组件只需实现 { value, onChange } 接口
export interface SlotComponents {
    [componentName: string]: React.ComponentType<{ value?: any; onChange?: (val: any) => void }>;
}

interface DynamicFormProps {
    schema: Array<TFormBlock | FormElement>;
    defaultValues?: Record<string, any>;
    events?: FormEvents;
    dataSources?: DataSourceFetchers;
    slotComponents?: SlotComponents;
    onChange?: (data: Record<string, any>) => void;
}

export const DynamicForm = forwardRef<DynamicFormRef, DynamicFormProps>(({
                                                                             schema: propsSchema,
                                                                             defaultValues,
                                                                             events,
                                                                             dataSources,
                                                                             slotComponents,
                                                                             onChange,
                                                                         }, ref) => {
    const [form] = Form.useForm();
    const [currentSchema, setCurrentSchema] = useState<FormSchema>(propsSchema);

    // 向外暴露的方法
    useImperativeHandle(ref, () => ({
        /**
         * 批量设置表单字段值
         * @param values 支持扁平或嵌套对象，如 { 'a.b': 1 } 或 { a: { b: 1 } }
         */
        setValues(values: Record<string, any>) {
            form.setFieldsValue(values);
            // 触发 onChange 通知外部最新值
            onChange?.(form.getFieldsValue(true));
        },
        /** 获取当前表单全量值 */
        getValues() {
            return form.getFieldsValue(true);
        },
        /** 手动触发表单校验 */
        validate() {
            return form.validateFields()
                .then(() => true)
                .catch(() => false);
        },
        /** 重置表单字段值和校验状态 */
        resetFields() {
            form.resetFields();
        },
        /** 动态修改 Schema 中字段的配置 */
        updateSchema(nameOrPatches: string | SchemaPatch[], field?: string, value?: any) {
            // 统一转为 patches 数组
            const patches: SchemaPatch[] = typeof nameOrPatches === 'string'
                ? [{ name: nameOrPatches, field: field!, value }]
                : nameOrPatches;

            // 按 name 建 map，方便查找
            const patchMap = new Map<string, Record<string, any>>();
            for (const p of patches) {
                if (!patchMap.has(p.name)) patchMap.set(p.name, {});
                patchMap.get(p.name)![p.field] = p.value;
            }

            // 深拷贝并递归修改 schema
            const applyPatches = (nodes: FormSchema): FormSchema =>
                nodes.map(node => {
                    if (node.type === 'formBlock' && "children" in node && node.children) {
                        return { ...node, children: applyPatches(node.children) };
                    }
                    const overrides = patchMap.get(node.name);
                    return overrides ? { ...node, ...overrides } : node;
                });

            setCurrentSchema(prev => applyPatches(prev));
        },
    }), [form, onChange]);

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
        // 处理 slot 类型组件：外部组件只需 { value, onChange }，由 Form.Item 自动注入
        if (node.type === 'slot') {
            const slotNode = node as TSlotComponent;
            const componentName = slotNode.component;

            if (componentName && slotComponents) {
                const SlotComponent = slotComponents[componentName];
                if (SlotComponent) {
                    const namePath = node.name.includes('.')
                        ? node.name.split('.')
                        : [node.name];

                    // 提取校验规则
                    const rules: any[] = node.rules
                        ?.map((rule: any) => ({
                            required: rule.required,
                            message: rule.message,
                            pattern: rule.pattern,
                            min: rule.min,
                            max: rule.max,
                            len: rule.len,
                        }))
                        .filter((r: any) => r.required || r.pattern || r.min || r.max || r.len) || [];

                    return (
                        <Col span={node.span ?? 24}>
                            <Form.Item
                                key={node.name}
                                name={namePath}
                                label={node.title}
                                hidden={node.hidden}
                                rules={rules}
                                validateTrigger="onBlur"
                            >
                                <SlotComponent/>
                            </Form.Item>
                        </Col>
                    );
                }
                console.warn(`[DynamicForm] slotComponents 中未找到组件 "${componentName}"`);
                return null;
            }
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
        // $datasource 格式：'方法名' 或 '方法名,参数1,参数2,...'
        // 例如：'getData' 或 'getData,1,2'
        let dataSourceFetcher: (() => Promise<KV[]>) | undefined;
        if ('$datasource' in elementNode && elementNode.$datasource && dataSources) {
            const [fetcherKey, ...args] = (elementNode.$datasource as string).split(',').map(s => s.trim());
            const fetcher = dataSources[fetcherKey];
            if (fetcher) {
                // 将参数绑定到 fetcher，子组件调用时无需关心参数
                dataSourceFetcher = () => fetcher(...args);
            }
        }

        return (
            <Col key={elementNode.name} span={elementNode.span ?? 24}>
                <Form.Item
                    name={namePath}
                    label={elementNode.title}
                    hidden={elementNode.hidden}
                    rules={rules}
                    validateTrigger="onBlur"
                >
                    <Component
                        schema={elementNode}
                        eventContext={eventContext}
                        events={events}
                        dataSourceFetcher={dataSourceFetcher}
                        dataSourceFetchers={dataSources}
                    />
                </Form.Item>
            </Col>
        );
    };

    return (
        <div className="desktop_dy_form">
            <Form
                form={form}
                initialValues={defaultValues}
                onValuesChange={() => {
                    onChange?.(form.getFieldsValue(true));
                }}
            >
                <Row gutter={[10, 12]}>
                    {currentSchema.map(renderNode)}
                </Row>
            </Form>
        </div>
    );
});

DynamicForm.displayName = 'DynamicForm';
