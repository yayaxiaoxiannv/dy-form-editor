// src/form-components/DynamicForm.tsx
import {Form} from 'antd-mobile';
import {get} from 'lodash-es';
import {FormTypeRender} from './registry';
import type {FormElement, KV, TFormBlock} from '@/form-type';
import {FORCE_VERTICAL_TYPES} from '../constants'

// 暴露给外部的事件参数，封装一层更友好的 API
export interface FormEventContext {
    form: any; // 原始 antd form 实例
    getValue: (path: string) => any; // 支持 'aa.b'
    setValue: (path: string, value: any) => void; // 支持 'aa.b'
}

export type FormEvents = Record<string, (val: any, context: FormEventContext) => void>;

export type DataSourceFetchers = Record<string, () => Promise<KV[]>>;

interface DynamicFormProps {
    schema: Array<TFormBlock | FormElement>;
    defaultValues?: Record<string, any>;
    events?: FormEvents;
    dataSources?: DataSourceFetchers; // 远程数据源字典
    onSubmit: (data: Record<string, any>) => void;
}

export const DynamicForm = ({schema, defaultValues, events, onSubmit}: DynamicFormProps) => {

    const [form] = Form.useForm();

    // 封装上下文工具，供 $change 事件内部使用
    const eventContext: FormEventContext = {
        form,
        getValue: (path: string) => {
            // 获取当前表单的完整树形数据，然后用 lodash-es 的 get 提取
            const allValues = form.getFieldsValue(true);
            return get(allValues, path);
        },
        setValue: (path: string, value: any) => {
            // antd-mobile 设置深层属性需要传入 namePath 数组
            const namePath = path.includes('.') ? path.split('.') : [path];
            form.setFieldValue(namePath, value);
        }
    };

    const renderNode = (node: TFormBlock | FormElement) => {
        const Component = FormTypeRender[node.type];

        let finalLayout: 'horizontal' | 'vertical' = 'horizontal';

        if (FORCE_VERTICAL_TYPES.includes(node.type)) {
            finalLayout = 'vertical';
        }

        if (!Component) {
            console.warn(`未找到类型为 ${node.type} 的组件渲染器`);
            return null;
        }

        // 如果是容器组件，直接渲染，并把 renderNode 函数传给它继续递归
        if (node.type === 'formBlock') {
            return (
                <Component
                    key={node.name}
                    schema={node}
                    renderNode={renderNode}
                />
            );
        }

        // ==========================================
        // 普通受控输入组件 (text, select, date, table) 的渲染逻辑
        // ==========================================
        const elementNode = node as FormElement;
        const namePath = elementNode.name.includes('.')
            ? elementNode.name.split('.')
            : elementNode.name;

        // 提取常规 rule
        const rules: any[] = elementNode.rules?.map(rule => ({required: rule.required, message: rule.message})) || [];

        // 🚨 核心校验机制补偿：如果当前节点是 table，向上提升深层遍历校验器
        if (elementNode.type === 'table') {
            const tableSchema = elementNode as import('@/form-type').TTable;
            rules.push({
                validator: (_: any, value: any[]) => {
                    if (!value || value.length === 0) return Promise.resolve();

                    // 遍历动态数组，手动检查每个单元格是否满足扁平 schema 中定义的 required 规则
                    for (let i = 0; i < value.length; i++) {
                        const row = value[i];
                        for (const col of tableSchema.columns) {
                            const isRequired = col.rules?.some(r => r.required);
                            // 依据最新的正交化调整，直接通过 column.name 取值
                            const cellValue = row[col.name as string];

                            if (isRequired && (cellValue === undefined || cellValue === null || cellValue === '')) {
                                return Promise.reject(new Error(`[${elementNode.title}] 第 ${i + 1} 项的 "${col.title}" 为必填项`));
                            }
                        }
                    }
                    return Promise.resolve();
                }
            });
        }

        return (
            <Form.Item
                key={elementNode.name}
                name={namePath}
                label={elementNode.type === 'table' ? null : elementNode.title}
                hidden={elementNode.hidden}
                rules={rules}
                layout={finalLayout}
                style={elementNode.type === 'table' ? {padding: 0} : undefined}
            >
                <Component schema={elementNode} eventContext={eventContext} events={events}/>
            </Form.Item>
        );
    };

    return (
        <div id="dyn-form-portal-root" className="dyn-form-mobile">
            <div className="form-wrapper rounded-page p-wrapper shadow-wrapper bg-white border border-border/60">
                <Form
                    form={form}
                    initialValues={defaultValues}
                    onFinish={onSubmit}
                    className="custom-form"
                    footer={
                        <div className="mt-section">
                            <button
                                type="submit"
                                className="submit-btn w-full bg-primary text-white font-semibold py-4 rounded-button shadow-submit flex items-center justify-center gap-2 transition"
                            >
                                <i className="fas fa-paper-plane text-sm"></i>
                                提交活动表单
                            </button>
                        </div>
                    }
                >
                    {schema.map(renderNode)}
                </Form>
            </div>
        </div>
    );
};