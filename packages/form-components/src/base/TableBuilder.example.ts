/**
 * Table SchemaBuilder 使用示例
 * 
 * 此文件仅用于验证 API 可用性，不纳入生产代码
 */

import { Table, Text, Selector, FormDate } from './SchemaBuilder';

// 示例 1: 基础表格
const basicTable = Table.create('basicTable', '基础表格')
    .addColumn(
        Text.input('ys', { title: '要素', rules: [{ required: true, message: '必填项' }] }),
        { width: 300 }
    )
    .addColumn(
        Selector.select('xx', {
            title: '选项',
            $datasource: 'Shifou',
            placeholder: '请选择',
            rules: [{ required: true, message: '必填项' }]
        }),
        { width: 120 }
    )
    .config({ canInsert: true })
    .getTable();

// 示例 2: 带日期列的表格
const tableWithDate = Table.create('dateTable', '含日期表格')
    .addColumn(
        FormDate.date('qrsj', { title: '确认时间', rules: [{ required: true, message: '必填项' }] }),
        { width: 150 }
    )
    .getTable();

console.log('Basic Table Schema:', JSON.stringify(basicTable, null, 2));
console.log('Table with Date:', JSON.stringify(tableWithDate, null, 2));

export { basicTable, tableWithDate };
