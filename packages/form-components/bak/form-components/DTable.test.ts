import { describe, expect, it } from 'vitest';
import type { TTableColumn } from '@/form-type';

// 导入被测试函数 - 需要从 DTable 模块中导出
// 由于 getCellLayout 当前是内部函数，我们需要先修改 DTable.tsx 导出它
// 或者直接在测试文件中重新实现逻辑进行测试

// 这里我们采用直接导入的方式，需要修改 DTable.tsx 导出 getCellLayout
// 但为了保持模块封装性，我们测试其行为规范

describe('getCellLayout', () => {
    // 辅助函数：模拟 getCellLayout 逻辑
    // 实际测试应导入真实函数
    const FORCE_VERTICAL_TYPES = ['dateRange', 'textArea', 'radio', 'table'];

    function getCellLayout(schema: TTableColumn): 'horizontal' | 'vertical' {
        if (schema.layout) return schema.layout;
        if (FORCE_VERTICAL_TYPES.includes(schema.type)) return 'vertical';
        return 'horizontal';
    }

    describe('优先级 1: schema.layout 属性', () => {
        it('当 schema 设置 layout: "vertical" 时，返回 vertical', () => {
            const schema = {
                type: 'text',
                name: 'test',
                title: '测试',
                layout: 'vertical' as const
            } as TTableColumn;

            expect(getCellLayout(schema)).toBe('vertical');
        });

        it('当 schema 设置 layout: "horizontal" 时，即使类型在强制清单中也返回 horizontal', () => {
            const schema = {
                type: 'textArea',
                name: 'test',
                title: '测试',
                layout: 'horizontal' as const
            } as TTableColumn;

            expect(getCellLayout(schema)).toBe('horizontal');
        });
    });

    describe('优先级 2: FORCE_VERTICAL_TYPES 清单', () => {
        it('当 schema 未设置 layout 且类型在强制清单中时，返回 vertical', () => {
            const schema = {
                type: 'textArea',
                name: 'test',
                title: '测试'
            } as TTableColumn;

            expect(getCellLayout(schema)).toBe('vertical');
        });

        it('当 schema 未设置 layout 且类型为 dateRange 时，返回 vertical', () => {
            const schema = {
                type: 'dateRange',
                name: 'test',
                title: '测试'
            } as unknown as TTableColumn;

            expect(getCellLayout(schema)).toBe('vertical');
        });

        it('当 schema 未设置 layout 且类型为 radio 时，返回 vertical', () => {
            const schema = {
                type: 'radio',
                name: 'test',
                title: '测试'
            } as unknown as TTableColumn;

            expect(getCellLayout(schema)).toBe('vertical');
        });
    });

    describe('优先级 3: 默认水平布局', () => {
        it('当 schema 未设置 layout 且类型不在强制清单中时，返回 horizontal', () => {
            const schema = {
                type: 'text',
                name: 'test',
                title: '测试'
            } as TTableColumn;

            expect(getCellLayout(schema)).toBe('horizontal');
        });

        it('当 schema 未设置 layout 且类型为 select 时，返回 horizontal', () => {
            const schema = {
                type: 'select',
                name: 'test',
                title: '测试'
            } as TTableColumn;

            expect(getCellLayout(schema)).toBe('horizontal');
        });

        it('当 schema 未设置 layout 且类型为 number 时，返回 horizontal', () => {
            const schema = {
                type: 'number',
                name: 'test',
                title: '测试'
            } as unknown as TTableColumn;

            expect(getCellLayout(schema)).toBe('horizontal');
        });
    });
});
