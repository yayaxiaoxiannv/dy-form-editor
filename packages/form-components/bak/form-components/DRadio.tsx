// components/DRadio.tsx
import { Radio } from 'antd-mobile';
import type { TRadio, KV } from '@/form-type'

export const DRadio = ({ value, onChange, schema, eventContext, events }: any) => {
    const typedSchema = schema as TRadio;
    const options: KV[] = typedSchema.datasource || [];

    const handleChange = (val: any) => {
        onChange?.(val);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](val, eventContext);
        }
    };

    return (
        <div className="radio-group-custom">
            <Radio.Group value={value} onChange={handleChange}>
                <div className="flex flex-wrap gap-x-3 gap-y-2">
                    {options.map(item => (
                        <div key={item.value} className="max-w-[calc(33.333%-0.5rem)]">
                            <Radio value={item.value} disabled={item.disabled}>
                                {item.label}
                            </Radio>
                        </div>
                    ))}
                </div>
            </Radio.Group>
        </div>
    );
};
