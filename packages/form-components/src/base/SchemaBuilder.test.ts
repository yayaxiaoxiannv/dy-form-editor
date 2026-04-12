import {describe, expect, it} from 'vitest';
import {FormBlock, FormDate, FormGraph, Selector, Table, Text,} from './SchemaBuilder';
import type {TTable} from "../form-type";

// ============================================================
// Text 类测试
// ============================================================

describe('Text', () => {
    describe('input', () => {
        it('should create a TInput with basic config', () => {
            const result = Text.input('username', {title: '用户名'});

            expect(result).toEqual({
                type: 'text',
                name: 'username',
                title: '用户名',
            });
        });

        it('should create a TInput with all options', () => {
            const result = Text.input('email', {
                title: '邮箱',
                placeholder: '请输入邮箱',
                disabled: false,
                allowClear: true,
                prefix: '@',
                suffix: '.com',
                rules: [{required: true, message: '必填项'}],
                $change: 'onEmailChange',
            });

            expect(result.type).toBe('text');
            expect(result.name).toBe('email');
            expect(result.placeholder).toBe('请输入邮箱');
            expect(result.allowClear).toBe(true);
            expect(result.prefix).toBe('@');
            expect(result.suffix).toBe('.com');
            expect(result.rules).toEqual([{required: true, message: '必填项'}]);
        });
    });

    describe('inputArea', () => {
        it('should create a TTextArea with basic config', () => {
            const result = Text.inputArea('description', {title: '描述'});

            expect(result).toEqual({
                type: 'textArea',
                name: 'description',
                title: '描述',
            });
        });

        it('should create a TTextArea with rows option', () => {
            const result = Text.inputArea('content', {
                title: '内容',
                rows: 5,
                placeholder: '请输入内容',
            });

            expect(result.type).toBe('textArea');
            expect(result.rows).toBe(5);
            expect(result.placeholder).toBe('请输入内容');
        });
    });

    describe('numberInput', () => {
        it('should create a TNumberInput with basic config', () => {
            const result = Text.numberInput('age', {title: '年龄'});

            expect(result).toEqual({
                type: 'number',
                name: 'age',
                title: '年龄',
            });
        });

        it('should create a TNumberInput with min/max', () => {
            const result = Text.numberInput('score', {
                title: '分数',
                min: 0,
                max: 100,
            });

            expect(result.type).toBe('number');
            expect(result.min).toBe(0);
            expect(result.max).toBe(100);
        });
    });

    describe('file', () => {
        it('should create a TFileUpload with basic config', () => {
            const result = Text.file('attachment', {
                title: '附件',
                multiple: true,
                maxCount: 5,
            });

            expect(result).toEqual({
                type: 'file',
                name: 'attachment',
                title: '附件',
                multiple: true,
                maxCount: 5,
            });
        });

        it('should create a TFileUpload with accept option', () => {
            const result = Text.file('document', {
                title: '文档',
                multiple: false,
                maxCount: 1,
                accept: ['.pdf', '.doc', '.docx'],
            });

            expect(result.accept).toEqual(['.pdf', '.doc', '.docx']);
        });
    });
});

// ============================================================
// Selector 类测试
// ============================================================

describe('Selector', () => {
    describe('select', () => {
        it('should create a TSelect with basic config', () => {
            const result = Selector.select('gender', {
                title: '性别',
            });

            expect(result).toEqual({
                type: 'select',
                name: 'gender',
                title: '性别',
            });
        });

        it('should create a TSelect with datasource', () => {
            const datasource = [
                {label: '男', value: 'male'},
                {label: '女', value: 'female'},
            ];
            const result = Selector.select('gender', {
                title: '性别',
                datasource,
                placeholder: '请选择性别',
            });

            expect(result.type).toBe('select');
            expect(result.datasource).toEqual(datasource);
            expect(result.placeholder).toBe('请选择性别');
        });

        it('should create a TSelect with $datasource for remote data', () => {
            const result = Selector.select('dept', {
                title: '部门',
                $datasource: 'getDeptList',
                showSearch: true,
                allowClear: true,
            });

            expect(result.$datasource).toBe('getDeptList');
            expect(result.showSearch).toBe(true);
            expect(result.allowClear).toBe(true);
        });
    });

    describe('treeSelect', () => {
        it('should create a TTreeSelect with basic config', () => {
            const result = Selector.treeSelect('category', {
                title: '分类',
            });

            expect(result).toEqual({
                type: 'treeSelect',
                name: 'category',
                title: '分类',
            });
        });

        it('should create a TTreeSelect with tree datasource', () => {
            const treeData = [
                {
                    label: '一级',
                    value: '1',
                    children: [
                        {label: '二级-1', value: '1-1'},
                        {label: '二级-2', value: '1-2'},
                    ],
                },
            ];
            const result = Selector.treeSelect('category', {
                title: '分类',
                datasource: treeData,
            });

            expect(result.datasource).toEqual(treeData);
        });
    });

    describe('radio', () => {
        it('should create a TRadio with basic config', () => {
            const result = Selector.radio('status', {
                title: '状态',
                datasource: [
                    {label: '启用', value: '1'},
                    {label: '禁用', value: '0'},
                ],
            });

            expect(result.type).toBe('radio');
            expect(result.name).toBe('status');
            expect(result.datasource).toHaveLength(2);
        });
    });

    describe('checkbox', () => {
        it('should create a TCheckbox with basic config', () => {
            const result = Selector.checkbox('hobbies', {
                title: '爱好',
                useCheckAll: true,
                datasource: [
                    {label: '阅读', value: 'reading'},
                    {label: '运动', value: 'sports'},
                ],
            });

            expect(result.type).toBe('checkbox');
            expect(result.useCheckAll).toBe(true);
        });
    });

    describe('switch', () => {
        it('should create a TSwitch with basic config', () => {
            const result = Selector.switch('enabled', {
                title: '是否启用',
            });

            expect(result).toEqual({
                type: 'switch',
                name: 'enabled',
                title: '是否启用',
            });
        });
    });
});

// ============================================================
// FormDate 类测试
// ============================================================

describe('FormDate', () => {
    describe('date', () => {
        it('should create a TDate with basic config', () => {
            const result = FormDate.date('birthday', {title: '生日'});

            expect(result).toEqual({
                type: 'date',
                name: 'birthday',
                title: '生日',
            });
        });

        it('should create a TDate with picker and format', () => {
            const result = FormDate.date('month', {
                title: '月份',
                picker: 'month',
                format: 'YYYY-MM',
            });

            expect(result.picker).toBe('month');
            expect(result.format).toBe('YYYY-MM');
        });
    });

    describe('range', () => {
        it('should create a TDateRange with basic config', () => {
            const result = FormDate.range('dateRange', {
                title: '日期范围',
                start: 'startDate',
                end: 'endDate',
            });

            expect(result.type).toBe('dateRange');
            expect(result.name).toBe('dateRange');
            expect(result.start).toBe('startDate');
            expect(result.end).toBe('endDate');
        });
    });
});

// ============================================================
// Table 类测试
// ============================================================

describe('Table', () => {
    describe('create', () => {
        it('should create a Table instance with name and title', () => {
            const table = Table.create('reviewTable', '审核表格');
            const result = table.getTable();

            expect(result.type).toBe('table');
            expect(result.name).toBe('reviewTable');
            expect(result.title).toBe('审核表格');
            expect(result.columns).toEqual([]);
        });
    });

    describe('addColumn', () => {
        it('should add a text column to table', () => {
            const result = Table.create('table', '测试表格')
                .addColumn(
                    Text.input('ys', {title: '要素', rules: [{required: true, message: '必填项'}]}),
                    {width: 300}
                )
                .getTable();

            expect(result.columns).toHaveLength(1);
            expect(result.columns[0]).toMatchObject({
                type: 'text',
                name: 'ys',

                title: '要素',
                width: 300,
                rules: [{required: true, message: '必填项'}],
            });
        });

        it('should add a select column with $datasource', () => {
            const result = Table.create('table', '测试表格')
                .addColumn(
                    Selector.select('xx', {
                        title: '选项',
                        $datasource: 'Shifou',
                        placeholder: '请选择',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 120}
                )
                .getTable();

            expect(result.columns[0]).toMatchObject({
                type: 'select',
                name: 'xx',
                title: '选项',
                width: 120,
                $datasource: 'Shifou',
                placeholder: '请选择',
            });
        });

        it('should add multiple columns with chain calls', () => {
            const result = Table.create('table', '测试表格')
                .addColumn(
                    Text.input('col1', {title: '列1'}),
                    {width: 100}
                )
                .addColumn(
                    Text.inputArea('col2', {title: '列2'}),
                    {width: 200}
                )
                .addColumn(
                    FormDate.date('col3', {title: '列3'}),
                    {width: 150}
                )
                .getTable();

            expect(result.columns).toHaveLength(3);

            // 验证列 1：结构属性与控件属性隔离
            expect(result.columns[0].name).toBe('col1');
            expect(result.columns[0].width).toBe(100);
            expect(result.columns[0].type).toBe('text');
            expect(result.columns[0].title).toBe('列1');

            // 验证列 2
            expect(result.columns[1].type).toBe('textArea');

            // 验证列 3
            expect(result.columns[2].type).toBe('date');
        });

        it('should add a textArea column', () => {
            const result = Table.create('table', '测试表格')
                .addColumn(
                    Text.inputArea('nr', {
                        title: '内容',
                        placeholder: '如否：请说明原因',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 250}
                )
                .getTable();

            expect(result.columns[0]).toMatchObject({
                type: 'textArea',
                name: 'nr',

                title: '内容',
                placeholder: '如否：请说明原因',
            });
        });

        it('should add a date column', () => {
            const result = Table.create('table', '测试表格')
                .addColumn(
                    FormDate.date('qrsj', {title: '确认时间'}),
                    {width: 150}
                )
                .getTable();

            expect(result.columns[0]).toMatchObject({
                type: 'date',
                name: 'qrsj',
                title: '确认时间',
            });
        });
    });

    describe('config', () => {
        it('should set canInsert to true', () => {
            const result = Table.create('table', '测试表格')
                .config({canInsert: true})
                .getTable();

            expect(result.canInsert).toBe(true);
        });

        it('should set canInsert to false', () => {
            const result = Table.create('table', '测试表格')
                .config({canInsert: false})
                .getTable();

            expect(result.canInsert).toBe(false);
        });

        it('should set bordered option', () => {
            const result = Table.create('table', '测试表格')
                .config({bordered: true})
                .getTable();

            expect(result.bordered).toBe(true);
        });

        it('should support chained config calls', () => {
            const result = Table.create('table', '测试表格')
                .config({canInsert: true})
                .config({bordered: true})
                .getTable();

            expect(result.canInsert).toBe(true);
            expect(result.bordered).toBe(true);
        });
    });

    describe('getTable', () => {
        it('should return complete TTable object', () => {
            const result = Table.create('businessReview', '业务评估审核')
                .addColumn(
                    Text.input('ys', {
                        title: '要素',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 300}
                )
                .addColumn(
                    Selector.select('xx', {
                        title: '选项',
                        $datasource: 'Shifou',
                        placeholder: '请选择',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 120}
                )
                .config({canInsert: false})
                .getTable();

            expect(result).toMatchObject({
                name: 'businessReview',
                title: '业务评估审核',
                type: 'table',
                canInsert: false,
                columns: [
                    {
                        type: 'text',
                        name: 'ys',

                        title: '要素',
                        width: 300,
                    },
                    {
                        type: 'select',
                        name: 'xx',

                        title: '选项',
                        width: 120,
                        $datasource: 'Shifou',
                    },
                ],
            });
        });
    });
});

// ============================================================
// FormBlock 类测试
// ============================================================

describe('FormBlock', () => {
    describe('create', () => {
        it('should create a FormBlock with name and title', () => {
            const result = FormBlock.create('basic', '基本信息')
                .add(Text.input('name', {title: '姓名'}))
                .add(Text.input('phone', {title: '手机号'}))
                .getGraph();

            expect(result.type).toBe('formBlock');
            expect(result.name).toBe('basic');
            expect(result.title).toBe('基本信息');
            expect(result.children).toHaveLength(2);
        });
    });

    describe('add', () => {
        it('should add text input to formBlock', () => {
            const result = FormBlock.create('info', '信息')
                .add(Text.input('username', {title: '用户名'}))
                .getGraph();

            expect(result.children).toHaveLength(1);
            expect(result.children[0]).toMatchObject({
                type: 'text',
                name: 'username',
                title: '用户名',
            });
        });

        it('should add select to formBlock', () => {
            const result = FormBlock.create('info', '信息')
                .add(Selector.select('gender', {
                    title: '性别',
                    datasource: [
                        {label: '男', value: 'male'},
                        {label: '女', value: 'female'},
                    ],
                }))
                .getGraph();

            expect(result.children[0]).toMatchObject({
                type: 'select',
                name: 'gender',
                title: '性别',
            });
        });

        it('should add multiple elements with chain calls', () => {
            const result = FormBlock.create('info', '信息')
                .add(Text.input('name', {title: '姓名'}))
                .add(Selector.select('gender', {title: '性别'}))
                .add(FormDate.date('birthday', {title: '生日'}))
                .getGraph();

            expect(result.children).toHaveLength(3);
        });

        it('should add table element to formBlock', () => {
            const tableSchema = Table.create('review', '审核')
                .addColumn(
                    Text.input('comment', {title: '意见'}),
                    {width: 200}
                )
                .getTable();

            const result = FormBlock.create('info', '信息')
                .add(tableSchema)
                .getGraph();

            expect(result.children).toHaveLength(1);
            expect(result.children[0]).toMatchObject({
                type: 'table',
                name: 'review',
                title: '审核',
            });
        });
    });

    describe('config', () => {
        it('should apply custom classNames to formBlock', () => {
            const result = FormBlock.create('info', '信息')
                .config({classNames: ['custom-block']})
                .add(Text.input('name', {title: '姓名'}))
                .getGraph();

            expect(result.classNames).toEqual(['custom-block']);
        });
    });
});

// ============================================================
// FormGraph 类测试
// ============================================================

describe('FormGraph', () => {
    describe('add', () => {
        it('should add formBlock to graph', () => {
            const graph = new FormGraph();
            const block = FormBlock.create('basic', '基本信息')
                .add(Text.input('name', {title: '姓名'}))
                .getGraph();

            const result = graph.add(block).getGraph();

            expect(result).toHaveLength(1);
            expect(result[0]).toBe(block);
        });
    });

    describe('check', () => {
        it('should pass when all names are unique', () => {
            const graph = new FormGraph();
            const block1 = FormBlock.create('basic', '基本信息')
                .add(Text.input('name', {title: '姓名'}))
                .getGraph();
            const block2 = FormBlock.create('extra', '额外信息')
                .add(Text.input('phone', {title: '电话'}))
                .getGraph();

            const result = graph.add(block1).add(block2).check();

            expect(result).toBe(graph);
        });

        it('should throw error when duplicate names exist', () => {
            const graph = new FormGraph();
            const block1 = FormBlock.create('basic', '基本信息')
                .add(Text.input('name', {title: '姓名'}))
                .getGraph();
            const block2 = FormBlock.create('basic', '重复区块')
                .add(Text.input('phone', {title: '电话'}))
                .getGraph();

            expect(() => {
                graph.add(block1).add(block2).check();
            }).toThrow('存在相同的字段key: basic');
        });
    });

    describe('toString', () => {
        it('should return JSON string of graph', () => {
            const graph = new FormGraph();
            const block = FormBlock.create('basic', '基本信息')
                .add(Text.input('name', {title: '姓名'}))
                .getGraph();

            const result = graph.add(block).toString();

            expect(typeof result).toBe('string');
            expect(() => JSON.parse(result)).not.toThrow();
        });
    });
});

// ============================================================
// 集成测试 - 完整表单场景
// ============================================================

describe('Integration - Complete Form Scenario', () => {
    it('should build a complete form with all element types', () => {
        const formBlock = FormBlock.create('sctfyhyfxmlxsqlc', '四川天府银行数智化外采项目验收申请流程')
            .add(Text.input('userName', {title: '发起人', span: 12}))
            .add(Text.input('deptName', {title: '发起人部门', span: 12}))
            .add(Selector.radio('xmfl', {
                title: '项目分类',
                span: 12,
                rules: [{required: true, message: '必填项'}],
                datasource: [
                    {value: '1', label: '咨询服务'},
                    {value: '2', label: '软件系统'},
                ],
            }))
            .add(Text.inputArea('xmlcb', {
                title: '项目里程碑',
                span: 24,
                rules: [{required: true, message: '必填项'}],
            }))
            .add(Table.create('ywpgsh', '业务评估审核')
                .addColumn(
                    Text.input('ys', {
                        title: '要素',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 300}
                )
                .addColumn(
                    Selector.select('xx', {
                        title: '选项',
                        $datasource: 'Shifou',
                        placeholder: '请选择',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 120}
                )
                .addColumn(
                    Text.inputArea('nr', {
                        title: '内容',
                        placeholder: '如否：请说明原因',
                        rules: [{required: true, message: '必填项'}],
                    }),
                    {width: 250}
                )
                .config({canInsert: false})
                .getTable())
            .getGraph();

        expect(formBlock.type).toBe('formBlock');
        expect(formBlock.children).toHaveLength(5);

        // Check table structure
        const table = formBlock.children[4] as TTable;
        expect(table.type).toBe('table');
        expect(table.name).toBe('ywpgsh');
        expect(table.canInsert).toBe(false);
        expect(table.columns).toHaveLength(3);

        // Check table columns
        expect(table.columns[0]).toMatchObject({
            type: 'text',

            title: '要素',
            width: 300,
        });
        expect(table.columns[1]).toMatchObject({
            type: 'select',

            title: '选项',
            width: 120,
            $datasource: 'Shifou',
        });
        expect(table.columns[2]).toMatchObject({
            type: 'textArea',

            title: '内容',
            width: 250,
            placeholder: '如否：请说明原因',
        });
    });

    it('should build a form graph with multiple blocks', () => {
        const graph = new FormGraph();

        const basicBlock = FormBlock.create('basic', '基本信息')
            .add(Text.input('name', {title: '姓名'}))
            .getGraph();

        const detailBlock = FormBlock.create('detail', '详细信息')
            .add(Text.inputArea('description', {title: '描述'}))
            .getGraph();

        graph.add(basicBlock).add(detailBlock).check();

        const result = graph.getGraph();
        expect(result).toHaveLength(2);
        expect(result[0].name).toBe('basic');
        expect(result[1].name).toBe('detail');
    });
});
