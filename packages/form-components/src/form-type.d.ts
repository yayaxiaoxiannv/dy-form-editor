// 布局, 移动端取sm, pc端取lg.  8, 16, 24 分别是占1/3  2/3 100%
export interface Layout {
    span?: number
    layout?: 'horizontal' | 'vertical';
}

export type ExcludeTypeAndName<T> = Omit<T, 'name' | 'type'>

export interface TRule {
    [name: string]: string | boolean | RegExp | number;

    message: string;
}

export interface FormElement extends Layout {
    type: string;   // 表单组件类型
    title: string; // 表单显示名称
    name: string;  // 表单名(不可重复)
    classNames?: string[]; // 自定义样式: string;  // 表单名(不可重复)
    rules?: TRule[]; // 校验规则
    disabled?: boolean; // 只读
    placeholder?: string; // 提示信息
    allowClear?: boolean; // 是否允许清除
    hidden?: boolean,
    component?: string
}

/*
* 文本类
* */
export interface Text extends FormElement {
    disabled?: boolean;
    prefix?: string; // 前缀文字
    suffix?: string; // 后缀文字
    $change?: string; // 触发变更的事件名称
    $valid?: string;  // 校验触发的事件名称
}

/**
 * 插槽组件：引用外部封装好的自定义组件
 * 外部组件只需实现 (props: { value: any; onChange: (val: any) => void }) => ReactNode
 * 由 Ant Design Form.Item 自动注入 value 和 onChange，完全受控
 */
export interface TSlotComponent extends FormElement {
    type: 'slot';
    component: string; // 外部组件名称，用于从 slotComponents 映射中查找
    disabled?: boolean;
}

// 单行文本
export interface TInput extends Text {
    type: 'text' // 组件类型
}

// 数字输入
export interface TNumberInput extends Text {
    type: 'number';
    min?: number;
    max?: number;
}

// 文本域
export interface TTextArea extends Text {
    type: 'textArea';
    rows?: number;
}

/*
*
* 选项类
*
* */

// Item结构
export interface KV {
    label: string;
    value: string;
    children?: KV[]; // 添加了可选的 children 属性，用于支持树形结构
    disabled?: boolean
}

// 拉取远端的参数,后面敲定?
type RemoveKV = string;  // 拉取远端的参数

export interface TOption extends FormElement {
    datasource?: KV[];
    mode?: 'single' | 'multiple';
    showSearch?: boolean;
    allowClear?: boolean;
    $datasource?: string;
    $change?: string;
}

export interface TSelect extends TOption {
    type: 'select'
    value?: string | string[];
}

export interface TTreeSelect extends TOption {
    type: 'treeSelect';
    value?: string | string[];
}

export interface TRadio extends TOption {
    type: 'radio';
    value?: string | string[];
}

export interface TCheckbox extends TOption {
    type: 'checkbox';
    mode: 'multiple';
    useCheckAll: boolean;
    value?: string[];
}

export interface TTransfer extends FormElement {
    type: 'transfer';
    $datasource?: string,
    datasource?: { value: string, label: string, [key: string]: any }[],
    value?: string;
    columns: any;
}

// 开关
export interface TSwitch extends FormElement {
    type: 'switch';
    value?: boolean;
    $change?: string
}

/*
*
* 时间类
*
* */
export interface TTime extends FormElement {
    type: 'time';
    format: string;
    allowClear: boolean;
}


/*
*
* 日期类
*
* */
export interface TTDateElement extends FormElement {
    picker?: 'date' | 'month' | 'week' | 'year';
    format?: string;
}

export interface TDate extends TTDateElement {
    type: 'date';
    $change?: string
}

export interface TDateRange extends TTDateElement {
    type: 'dateRange';
    start: string;
    end: string;
    $change?: string
}


export type DistributiveOmit<T, K extends keyof any> = T extends any ? Omit<T, K> : never;

export interface TableColumnConfig {
    width?: number | string;
}

// 2. 使用 DistributiveOmit 替代原生的 Omit
export type TTableColumn = DistributiveOmit<
    TInput | TSelect | TTextArea | TDate | TTransfer | TFileUpload,
    'span'
> & TableColumnConfig;

export interface TTable extends FormElement {
    type: 'table';
    columns: TTableColumn[];
    bordered?: boolean;
    canInsert?: boolean;
    $change?: string;
}

/*
*
* 文件类
*
* */

type AcceptType = 'image/*' | 'video/*' | 'audio/*' | '.pdf' | '.doc' | '.docx' | '.xls' | '.xlsx';

export interface TFileUpload extends FormElement {
    type: 'file';
    multiple?: boolean;
    accept?: AcceptType[];
    $change?: string,
    maxCount?: number,
    disabled?: boolean,
}

/*
*
* 容器
*
* */
export interface TContainer<T> {
    name: string;
    title: string;
    classNames?: string[];
    rules?: TRule[];
    children: T[];
    $change?: string; // 触发变更的事件名称
    $valid?: string;  // 校验触发的事件名称
}

export interface TFormBlock extends TContainer<TInput | TNumberInput | TSelect | TTextArea | TTime | TDate | TDateRange | TFileUpload | TTable | TTreeSelect | TRadio | TCheckbox | TSwitch | TTransfer | TSlotComponent> {
    type: 'formBlock';
}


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
    onChange?: (data: Record<string, any>) => void;
}

/**
 * 通过 ref 暴露给业务端的方法
 * 使用方式：
 *   const ref = useRef<DynamicFormRef>(null);
 *   ref.current?.setValues({ fieldName: value });
 */
export interface DynamicFormRef {
    /** 批量设置表单字段值，支持嵌套路径（如 'a.b.c'） */
    setValues: (values: Record<string, any>) => void;
    /** 获取当前表单全量值 */
    getValues: () => Record<string, any>;
    /** 手动触发表单校验，校验通过 resolve(true)，失败 resolve(false) */
    validate: () => Promise<boolean>;
    /** 重置表单字段值和校验状态为初始值 */
    resetFields: () => void;
}