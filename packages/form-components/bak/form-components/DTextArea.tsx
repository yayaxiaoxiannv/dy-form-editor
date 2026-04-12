// components/DTextArea.tsx
import { Textarea } from '@/components/ui/textarea-enhanced';
import type { TTextArea } from '@/form-type'

export const DTextArea = ({ value, onChange, schema, eventContext, events }: any) => {
    const typedSchema = schema as TTextArea;

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const val = e.target.value;
        onChange?.(val);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](val, eventContext);
        }
    };

    return (
        <Textarea
            placeholder={typedSchema.placeholder}
            value={value}
            onChange={handleChange}
            disabled={typedSchema.disabled}
            rows={typedSchema.rows || 10}
            allowClear={typedSchema.allowClear}
        />
    );
};
