// components/DNumberInput.tsx
import { Input } from '@/components/ui/input-enhanced';
import type { TNumberInput } from '@/form-type'

export const DNumberInput = ({ value, onChange, schema, eventContext, events }: any) => {
    const typedSchema = schema as TNumberInput;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        const numVal = val === '' ? undefined : Number(val);
        onChange?.(numVal);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](numVal, eventContext);
        }
    };

    return (
        <Input
            type="number"
            placeholder={typedSchema.placeholder}
            value={value?.toString() ?? ''}
            onChange={handleChange}
            disabled={typedSchema.disabled}
            allowClear={typedSchema.allowClear}
        />
    );
};
