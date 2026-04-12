import { useState } from 'react';
import dayjs from 'dayjs';
import type { TDateRange } from '@/form-type';
import { CalendarIcon } from 'lucide-react';
import type { DateRange } from 'react-day-picker';

// 引入 @base-ui/react Popover 和 Calendar 组件
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// 引入表单上下文以获取 events
import { useDynamicFormContext } from './DynamicFormProvider';

export const DDateRange = ({ value, onChange, schema, eventContext }: any) => {
    const typedSchema = schema as TDateRange;
    const [open, setOpen] = useState(false);
    const { events } = useDynamicFormContext();

    const formatStr = typedSchema.format || 'YYYY-MM-DD';

    // 将 value 转换为 DateRange 类型，供 Calendar 使用
    const getDateRange = (): DateRange | undefined => {
        if (!value) return undefined;
        
        const startDate = value?.[typedSchema.start];
        const endDate = value?.[typedSchema.end];
        
        if (!startDate && !endDate) return undefined;
        
        return {
            from: startDate ? dayjs(startDate).toDate() : undefined,
            to: endDate ? dayjs(endDate).toDate() : undefined,
        };
    };

    const handleSelect = (range: DateRange | undefined) => {
        if (!range) return;

        const newValue: { [key: string]: string } = {
            [typedSchema.start]: range.from ? dayjs(range.from).format(formatStr) : '',
            [typedSchema.end]: range.to ? dayjs(range.to).format(formatStr) : '',
        };

        onChange?.(newValue);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](newValue, eventContext);
        }
    };

    const renderDateText = (val: string | undefined) => {
        return val ? val : '';
    };

    const dateRange = getDateRange();
    const startDate = value?.[typedSchema.start];
    const endDate = value?.[typedSchema.end];

    return (
        <div className="date-range flex items-center gap-2">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger
                    disabled={typedSchema.disabled}
                    render={(props) => (
                        <div className="flex w-full gap-2">
                            {/* 开始日期 */}
                            <div
                                {...props}
                                className={`input-base flex-1 flex items-center justify-between cursor-pointer ${typedSchema.disabled ? 'adm-input-disabled opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <span className={`adm-input-element ${startDate ? "text-text-primary" : "text-text-placeholder"}`}>
                                    {renderDateText(startDate) || typedSchema.placeholder || '开始日期'}
                                </span>
                                <CalendarIcon className="w-4 h-4 text-text-placeholder" />
                            </div>

                            <span className="text-text-label flex items-center">至</span>

                            {/* 结束日期 */}
                            <div
                                className={`input-base flex-1 flex items-center justify-between cursor-pointer ${typedSchema.disabled ? 'adm-input-disabled opacity-50 cursor-not-allowed' : ''}`}
                            >
                                <span className={`adm-input-element ${endDate ? "text-text-primary" : "text-text-placeholder"}`}>
                                    {renderDateText(endDate) || '结束日期'}
                                </span>
                                <CalendarIcon className="w-4 h-4 text-text-placeholder" />
                            </div>
                        </div>
                    )}
                />

                {/* 核心机制：使用 PopoverContent 的 container 属性重定向 DOM 挂载点 */}
                <PopoverContent className="w-auto p-0 z-[100] bg-white border-border shadow-lg" align="start">
                    <Calendar
                        mode="range"
                        selected={dateRange}
                        onSelect={handleSelect}
                        initialFocus
                    />
                </PopoverContent>
            </Popover>
        </div>
    );
};
