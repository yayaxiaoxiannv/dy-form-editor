import { useState } from 'react';
import dayjs from 'dayjs';
import type { TDate } from '@/form-type';
import { CalendarIcon } from 'lucide-react';

// 引入 @base-ui/react Popover 和 Calendar 组件
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

// 引入表单上下文以获取 events
import { useDynamicFormContext } from './DynamicFormProvider';

export const DDate = ({ value, onChange, schema, eventContext }: any) => {
    const typedSchema = schema as TDate;
    const [open, setOpen] = useState(false);
    const { events } = useDynamicFormContext();

    const handleSelect = (date: Date | undefined) => {
        if (!date) return;

        const formatStr = typedSchema.format || 'YYYY-MM-DD';
        const dateString = dayjs(date).format(formatStr);

        onChange?.(dateString);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](dateString, eventContext);
        }

        setOpen(false); // 选中后自动关闭
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
                disabled={typedSchema.disabled}
                render={(props) => (
                    <div
                        {...props}
                        className={`input-base w-full flex items-center justify-between cursor-pointer ${typedSchema.disabled ? 'adm-input-disabled opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <span className={`adm-input-element ${value ? "text-text-primary" : "text-text-placeholder"}`}>
                            {value ? value : (typedSchema.placeholder || '请选择日期')}
                        </span>
                        <CalendarIcon className="w-4 h-4 text-text-placeholder" />
                    </div>
                )}
            />

            {/* 核心机制：使用 PopoverContent 的 container 属性重定向 DOM 挂载点 */}
            <PopoverContent className="w-auto p-0 z-[100] bg-white border-border shadow-lg" align="start">
                <Calendar
                    mode="single"
                    selected={value ? dayjs(value).toDate() : undefined}
                    onSelect={handleSelect}
                    initialFocus
                />
            </PopoverContent>
        </Popover>
    );
};
