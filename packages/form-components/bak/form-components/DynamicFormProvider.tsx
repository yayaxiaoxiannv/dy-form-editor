import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider } from 'antd-mobile';
import zhCN from 'antd-mobile/es/locales/zh-CN';
import type { TFileUpload } from '@/form-type';

export type FormEventContext = {
    form: any;
    getValue: (path: string) => any;
    setValue: (path: string, value: any) => void;
};
export type FormEvents = Record<string, (val: any, context: FormEventContext) => void>;
export type DataSourceFetchers = Record<string, () => Promise<any[]>>;

// 建立全局配置的类型定义
export interface GlobalComponentConfig {
    file?: Partial<Omit<TFileUpload, 'type' | 'name'>> & {
        // 提供一个可选的全局上传逻辑，返回远端 URL 或 文件对象
        uploadAction?: (file: File) => Promise<any>;
        maxSize?: number; // 全局最大文件体积限制 (Byte)
    };
    // 未来可扩展其他组件的全局配置
    // text?: Partial<TInput>;
}

interface DynamicFormContextValue {
    events?: FormEvents;
    dataSources?: DataSourceFetchers;
    globalConfig?: GlobalComponentConfig; // 👈 注入全局配置
}

const DynamicFormContext = createContext<DynamicFormContextValue>({});

export const useDynamicFormContext = () => useContext(DynamicFormContext);

interface DynamicFormProviderProps extends DynamicFormContextValue {
    children: ReactNode;
}

export const DynamicFormProvider: React.FC<DynamicFormProviderProps> = ({
                                                                            children,
                                                                            events,
                                                                            dataSources,
                                                                            globalConfig // 👈 接收配置
                                                                        }) => {
    const [queryClient] = useState(() => new QueryClient({
        defaultOptions: {
            queries: {
                refetchOnWindowFocus: false,
                retry: 1,
                staleTime: 1000 * 60 * 5,
            },
        },
    }));

    return (
        <QueryClientProvider client={queryClient}>
            <ConfigProvider locale={zhCN}>
                <DynamicFormContext.Provider value={{ events, dataSources, globalConfig }}>
                    {children}
                </DynamicFormContext.Provider>
            </ConfigProvider>
        </QueryClientProvider>
    );
};