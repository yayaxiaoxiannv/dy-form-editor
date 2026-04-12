import type {
    ExcludeTypeAndName,
    FormElement, TableColumnConfig,
    TCheckbox,
    TContainer,
    TDate,
    TDateRange,
    TFileUpload,
    TFormBlock,
    TInput,
    TNumberInput,
    TRadio,
    TSelect,
    TSwitch,
    TTable,
    TTableColumn,
    TTextArea,
    TTransfer,
    TTreeSelect
} from "../form-type";

// src/form/SchemaBuilder.ts (局部替换 Table 类)

export class Table {
    private _columns: TTableColumn[] = [];
    private _config: Partial<ExcludeTypeAndName<TTable>> = {};
    private _name: string;
    private _title: string;

    constructor(name: string, title: string) {
        this._name = name;
        this._title = title;
    }

    static create(name: string, title: string) {
        return new Table(name, title);
    }

    /**
     * 添加列，保证控件 schema 原汁原味保留在 element 属性中
     */
    addColumn(element: FormElement, columnConfig?: TableColumnConfig) {
        const column: TTableColumn = {
            ...element as any,
            ...(columnConfig || {})
        };
        this._columns.push(column);
        return this;
    }

    config(config: Partial<ExcludeTypeAndName<TTable>>) {
        this._config = { ...this._config, ...config };
        return this;
    }

    getTable(): TTable {
        return {
            name: this._name,
            title: this._title,
            type: 'table',
            columns: this._columns,
            ...this._config
        } as TTable;
    }
}

export class Text {
    static input(name: string, options: ExcludeTypeAndName<TInput>): TInput {
        return {
            ...options,
            name,
            type: "text",
        };
    }

    static inputArea(name: string, options: ExcludeTypeAndName<TTextArea>): TTextArea {
        return {
            ...options,
            name,
            type: "textArea",
        };
    }

    static numberInput(name: string, options: ExcludeTypeAndName<TNumberInput>): TNumberInput {
        return {
            ...options,
            name,
            type: "number",
        };
    }

    static file(name: string, options: ExcludeTypeAndName<TFileUpload>): TFileUpload {
        return {
            ...options,
            name,
            type: "file",
        };
    }
}

export class Selector {
    static select(name: string, options: ExcludeTypeAndName<TSelect>): TSelect {
        return {
            ...options,
            name,
            type: 'select'
        }
    }

    static treeSelect(name: string, options: ExcludeTypeAndName<TTreeSelect>): TTreeSelect {
        return {
            ...options,
            name,
            type: 'treeSelect'
        }
    }

    static radio(name: string, options: ExcludeTypeAndName<TRadio>): TRadio {
        return {
            ...options,
            name,
            type: 'radio'
        }
    }

    static checkbox(name: string, options: ExcludeTypeAndName<TCheckbox>): TCheckbox {
        return {
            ...options,
            name,
            type: 'checkbox'
        }
    }

    static switch(name: string, options: ExcludeTypeAndName<TSwitch>): TSwitch {
        return {
            ...options,
            name,
            type: 'switch'
        }
    }

    static transfer(name: string, options: ExcludeTypeAndName<TTransfer>): TTransfer {
        return {
            ...options,
            name,
            type: 'transfer'
        }
    }
}

export abstract class Container<T> {
    children: (T | FormElement)[] = [];
    protected _config: Partial<TContainer<FormElement>> = {}
    name: string;
    title: string;

    constructor(name: string, title: string) {
        this.name = name;
        this.title = title;
    }

    config(config: Omit<TContainer<FormElement>, 'name' | 'title' | 'children'>) {
        // @ts-ignore 过滤不需要字段
        const {name, title, children, ...others} = config;
        this._config = others;
        return this;
    }

}

export class FormBlock extends Container<FormElement> {
    constructor(name: string, title: string) {
        super(name, title);
    }

    static create(name: string, title: string) {
        return new FormBlock(name, title);
    }

    add(ele: FormElement) {
        this.children.push(ele);
        return this;
    }

    getGraph(): TFormBlock {
        return {
            name: this.name,
            title: this.title,
            type: 'formBlock',
            // @ts-ignore - children 数组元素类型在运行时保证为表单元素类型
            children: this.children,
            ...this._config
        }
    }
}

export class FormDate {
    static date(name: string, options: ExcludeTypeAndName<TDate>): TDate {
        return {
            ...options,
            name,
            type: "date",
        };
    }

    static range(name: string, options: ExcludeTypeAndName<TDateRange>): TDateRange {
        return {
            ...options,
            name,
            type: "dateRange",
        };
    }
}

export class FormGraph {
    graph: Array<TFormBlock | FormElement> = [];

    add(ele: TFormBlock | FormElement) {
        this.graph.push(ele);
        return this;
    }

    check() {
        const names: string[] = [];

        function dig(_graph: Array<TFormBlock | FormElement>) {
            for (const item of _graph) {
                if (names.includes(item.name)) {
                    throw new Error(`存在相同的字段key: ${item.name}`)
                }
                names.push(item.name);
                if ('children' in item) {
                    dig(item.children);
                }
            }
        }

        dig(this.graph);
        return this;
    }

    toString() {
        this.check();
        return JSON.stringify(this.graph, null, '');
    }

    getGraph() {
        return this.graph;
    }
}
