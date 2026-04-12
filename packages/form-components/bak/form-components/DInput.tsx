// components/DInput.tsx
import { Input } from '@/components/ui/input-enhanced';
import type { TInput } from '@/form-type'

export const DInput = ({ value, onChange, schema, eventContext, events }: any) => {
    const typedSchema = schema as TInput;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        onChange?.(val); // 通知 antd 更新视图状态

        // 触发自定义联动，直接透传封装好的上下文
        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](val, eventContext);
        }
    };

    return (
        <Input
            placeholder={typedSchema.placeholder}
            value={value}
            onChange={handleChange}
            disabled={typedSchema.disabled}
            allowClear={typedSchema.allowClear}
            prefix={typedSchema.prefix}
            suffix={typedSchema.suffix}
        />
    );
};