import { useMemo } from 'react';
import { DotLoading } from 'antd-mobile';
import { useQuery } from '@tanstack/react-query';
import { useDynamicFormContext } from './DynamicFormProvider';
import type { TSelect, KV } from '@/form-type';

// 引入 @base-ui/react Select 组件
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const DSelect = ({
    value,
    onChange,
    schema,
    eventContext
}: any) => {
    const typedSchema = schema as TSelect;
    const { dataSources, events } = useDynamicFormContext();

    const fetcher = typedSchema.$datasource ? dataSources?.[typedSchema.$datasource] : null;

    // 保留远程数据源获取逻辑
    const { data: remoteOptions, isLoading, isError } = useQuery<KV[]>({
        queryKey: ['form_datasource', typedSchema.$datasource],
        queryFn: fetcher || (() => Promise.resolve([])),
        enabled: !!typedSchema.$datasource && !!fetcher,
    });

    const finalOptions: KV[] = useMemo(() => {
        if (typedSchema.$datasource && remoteOptions) {
            return remoteOptions;
        }
        return typedSchema.datasource || [];
    }, [typedSchema.datasource, typedSchema.$datasource, remoteOptions]);

    const selectedItem = finalOptions.find(item => item.value === value);

    // 实现 handleValueChange，同时触发 onChange 和 $change 事件
    const handleValueChange = (newValue: string | null) => {
        if (newValue === null) return;
        
        onChange?.(newValue);

        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](newValue, eventContext);
        }
    };

    if (isLoading) return <div className="p-3 text-sm text-blue-500"><DotLoading color="primary" /> 加载中</div>;
    if (isError) return <div className="p-3 text-sm text-red-500">数据加载失败</div>;

    return (
        <Select onValueChange={handleValueChange} disabled={typedSchema.disabled}>
            <SelectTrigger className="w-full h-auto min-h-[46px] bg-bg-input border-border rounded-input shadow-input data-[placeholder]:text-text-placeholder">
                <SelectValue>
                    {selectedItem ? selectedItem.label : (typedSchema.placeholder || '请选择')}
                </SelectValue>
            </SelectTrigger>

            {/* 核心机制：使用 SelectContent 的 container 属性重定向 DOM 挂载点 */}
            <SelectContent className="z-[100] bg-white border-border shadow-lg max-h-60">
                {finalOptions.map(item => (
                    <SelectItem key={item.value} value={item.value} disabled={item.disabled}>
                        {item.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};
