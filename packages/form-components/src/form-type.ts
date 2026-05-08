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
// type RemoveKV = string;  // 拉取远端的参数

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

// 评分
export interface TRate extends FormElement {
    type: 'rate';
    /** 最大星数，默认 5 */
    count?: number;
    /** 是否允许半星，默认 false */
    allowHalf?: boolean;
    /** 是否允许再次点击后清除，默认 true */
    allowClear?: boolean;
    $change?: string;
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
    TInput | TSelect | TTextArea | TDate | TTransfer | TFileUpload | TNumberInput,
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

/**
 * 文件上传组件回显所需的文件详情对象
 * 业务端通过 $change handler 获取 fileCode 后，调用接口获取文件详情，
 * 然后通过 context.setValue 写回给表单字段（value 存 fileCode）
 */
export interface FileItem {
    /** 文件标识，即 value 中存储的 fileCode */
    fileCode: string;
    /** 文件名称 */
    name: string;
    /** 文件访问 URL，用于预览和下载 */
    url?: string;
    /** 文件大小（字节） */
    size?: number;
    /** 文件 MIME 类型 */
    type?: string;
}

// accept 支持任意文件扩展名（如 '.pdf'）或 MIME 通配符（如 'image/*'），由 beforeUpload 手动校验

/**
 * 文件上传组件
 * - value 存 fileCode（string 单文件 | string[] 多文件）
 * - 回显：组件挂载时通过 $change 将 fileCode 传给业务端，业务端获取详情后通过 context.setValue 回写
 * - 上传/预览/删除：通过 events 中的约定方法注入（onFileUpload / onFilePreview / onFileRemove）
 * - 文件类型校验：不走浏览器原生 accept 弹窗，由 beforeUpload 手动校验
 */
export interface TFileUpload extends FormElement {
    type: 'file';
    multiple?: boolean;
    /** 允许的文件类型，支持扩展名（'.pdf'）或 MIME 通配符（'image/*'） */
    accept?: string[];
    /** 回显事件名：组件挂载时将 fileCode(s) 传给业务端，业务端获取详情后回写 */
    $change?: string;
    maxCount?: number;
    disabled?: boolean;
    /** 文件类型不合规时的自定义提示信息 */
    acceptMessage?: string;
}

/**
 * 校验文件类型是否符合 accept 规则
 * 支持 MIME 通配符（如 'image/*'）和扩展名（如 '.pdf'）
 * 用于 beforeUpload 中手动校验，替代浏览器原生 accept 弹窗
 */
export function validateFileType(file: File, accept: string[]): boolean {
    if (!accept || accept.length === 0) return true;

    const fileName = file.name.toLowerCase();
    const fileType = file.type.toLowerCase();

    return accept.some(rule => {
        const r = rule.toLowerCase();
        // 扩展名匹配：'.pdf', '.docx'
        if (r.startsWith('.')) {
            return fileName.endsWith(r);
        }
        // MIME 通配符匹配：'image/*', 'video/*', 'audio/*'
        if (r.endsWith('/*')) {
            const prefix = r.slice(0, -2);
            return fileType.startsWith(prefix + '/');
        }
        // 精确 MIME 匹配：'application/pdf'
        return fileType === r;
    });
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

export interface TFormBlock extends TContainer<TInput | TNumberInput | TSelect | TTextArea | TTime | TDate | TDateRange | TFileUpload | TTable | TTreeSelect | TRadio | TCheckbox | TSwitch | TTransfer | TSlotComponent | TRate> {
    type: 'formBlock';
}


// 暴露给外部的事件参数，封装一层更友好的 API
export interface FormEventContext {
    form: any; // 原始 antd form 实例
    getValue: (path: string) => any; // 支持 'aa.b'
    setValue: (path: string, value: any) => void; // 支持 'aa.b'
}

export type FormEvents = Record<string, (val: any, context: FormEventContext) => any>;

/**
 * 远程数据源 fetcher 字典。
 * 每个 fetcher 可接受任意数量的参数（字符串），参数来自 schema.$datasource 的逗号分隔部分。
 * 例如：$datasource: 'getData,1,2'  →  dataSources['getData']('1', '2')
 */
export type DataSourceFetchers = Record<string, (...args: string[]) => Promise<KV[]>>;

/** 表单 Schema 类型 */
export type FormSchema = Array<TFormBlock | FormElement>;

/** Schema 字段级别的配置修改项 */
export interface SchemaPatch {
    /** 表单字段 name */
    name: string;
    /** 要修改的配置 key，如 'hidden'、'disabled'、'datasource'、'rules' 等 */
    field: string;
    /** 配置值 */
    value: any;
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
    /** 动态修改 Schema 中字段的配置，用于实现字段间联动。
     *  - 单个修改：updateSchema('fieldName', 'hidden', true)
     *  - 批量修改：updateSchema([{ name: 'a', field: 'hidden', value: true }, ...])
     *  会产生新的 schema 引用以触发重渲染。 */
    updateSchema: (nameOrPatches: string | SchemaPatch[], field?: string, value?: any) => void;
}