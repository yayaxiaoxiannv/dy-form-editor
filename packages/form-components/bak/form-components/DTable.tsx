// src/form-components/DTable.tsx
import type { TTable, TTableColumn } from '@/form-type';
import { FormTypeRender } from './registry';
import { FORCE_VERTICAL_TYPES } from '@/constants';

/**
 * 获取单元格布局类型
 * 优先级: schema.layout > FORCE_VERTICAL_TYPES > 默认 'horizontal'
 */
function getCellLayout(schema: TTableColumn): 'horizontal' | 'vertical' {
    // 1. schema 中的 layout 属性(最高优先级)
    if (schema.layout) return schema.layout;

    // 2. 检查是否在强制垂直清单中
    if (FORCE_VERTICAL_TYPES.includes(schema.type)) return 'vertical';

    // 3. 默认左右布局
    return 'horizontal';
}

interface DTableProps {
    value?: Record<string, any>[];
    onChange?: (value: Record<string, any>[]) => void;
    schema: TTable;
    eventContext?: any;
    events?: Record<string, Function>;
}

export const DTable = ({ value, onChange, schema, eventContext, events }: DTableProps) => {
    const typedSchema = schema as TTable;
    const columns = typedSchema.columns;

    const rows = Array.isArray(value) ? value : [];

    const handleAddRow = () => onChange?.([...rows, {}]);

    const handleDeleteRow = (index: number) => {
        const newRows = [...rows];
        newRows.splice(index, 1);
        onChange?.(newRows);
    };

    // 核心变更：使用 name 替代 dataIndex 进行状态变更
    const handleCellChange = (rowIndex: number, name: string, newValue: any) => {
        const newRows = [...rows];
        newRows[rowIndex] = {
            ...newRows[rowIndex],
            [name]: newValue
        };
        onChange?.(newRows);
    };

    const renderCell = (column: TTableColumn, rowIndex: number, rowValue: any) => {
        const Component = FormTypeRender[column.type] || FormTypeRender['text'];
        const layout = getCellLayout(column);

        // 垂直布局
        if (layout === 'vertical') {
            const isRequired = column.rules?.some(r => r.required);
            return (
                <div className="subform-field flex flex-col py-2">
                    <div className="subform-label relative text-label-sm font-medium uppercase tracking-wide text-text-label-sub mb-1 pl-3">
                        {isRequired && <span className="absolute left-0 text-red-500">*</span>}
                        {column.title}
                    </div>
                    <Component
                        schema={column}
                        value={rowValue}
                        onChange={(val: any) => handleCellChange(rowIndex, column.name as string, val)}
                        eventContext={eventContext}
                        events={events}
                    />
                </div>
            );
        }

        // 水平布局
        return (
            <div className="subform-field flex flex-row items-center py-2">
                <div className="subform-label text-label-sm font-medium text-text-label-sub w-24 shrink-0 relative pl-3">
                    {column.rules?.some(r => r.required) && <span className="absolute left-0 text-red-500">*</span>}
                    {column.title}
                </div>
                <div className="flex-1">
                    <Component
                        schema={column}
                        value={rowValue}
                        onChange={(val: any) => handleCellChange(rowIndex, column.name as string, val)}
                        eventContext={eventContext}
                        events={events}
                    />
                </div>
            </div>
        );
    };

    return (
        <div className="w-full">
            {/* 子表单计数徽章 */}
            {rows.length > 0 && (
                <div className="flex items-center justify-between mb-3 mt-2">
                    <h3 className="text-subtitle font-semibold text-text-title flex items-center gap-1.5">
                        {typedSchema.title}
                    </h3>
                    <span className="subform-count bg-badge-bg text-badge-text text-badge font-medium px-3 py-1 rounded-badge">
                        {rows.length} 项
                    </span>
                </div>
            )}

            {rows.map((row, rowIndex) => (
                <div
                    key={rowIndex}
                    className="subform-card p-2 bg-gray-50 rounded-card p-card shadow-card border border-border-light relative mb-4"
                >
                    {/* 删除按钮 (右上角) */}
                    <div
                        className="subform-delete-btn top-0 absolute right-0 w-8 h-8 leanding-8 rounded-delete bg-bg-delete border border-border flex justify-center text-text-disabled shadow-delete cursor-pointer"
                        onClick={() => handleDeleteRow(rowIndex)}
                    >
                        x
                    </div>

                    {/* 子表单内容区 */}
                    <div className="space-y-3.5 pr-6">
                        {columns.map(column => (
                            // 核心变更：使用 column.name 获取数据
                            <div key={column.name} className="w-full">
                                {renderCell(column, rowIndex, row[column.name as string])}
                            </div>
                        ))}
                    </div>
                </div>
            ))}

            {typedSchema.canInsert !== false && (
                <button
                    type="button"
                    onClick={handleAddRow}
                    className="subform-add-btn w-full bg-button-add rounded-button py-3.5 px-5 border-2 border-dashed border-border-dashed flex items-center justify-center gap-2 text-primary font-medium text-label transition"
                >
                    <i className="fas fa-plus-circle text-base text-primary-light"></i>
                    <span>添加{typedSchema.title || '明细'}</span>
                </button>
            )}
        </div>
    );
};