import {useMemo, useRef, useState} from 'react';
import {Toast} from 'antd-mobile';
import {useDynamicFormContext} from './DynamicFormProvider';
import type {TFileUpload} from '@/form-type';

interface FileItem {
    url?: string;
    file?: File;
    name: string;
    type: string;
    status: 'pending' | 'uploading' | 'success' | 'error';
}

export const DFile = ({value, onChange, schema, eventContext, events}: any) => {
    const typedSchema = schema as TFileUpload;
    const {globalConfig} = useDynamicFormContext();
    const inputRef = useRef<HTMLInputElement>(null);

    // 1. 合并配置：Schema 优先，GlobalConfig 兜底
    const config = useMemo(() => {
        const globalFileConfig = globalConfig?.file || {};
        return {
            accept: typedSchema.accept || globalFileConfig.accept || [],
            multiple: typedSchema.multiple ?? globalFileConfig.multiple ?? false,
            maxCount: typedSchema.maxCount ?? globalFileConfig.maxCount ?? 9,
            maxSize: globalFileConfig.maxSize, // 仅通过全局配置管控大小
            disabled: typedSchema.disabled ?? false,
            uploadAction: globalFileConfig.uploadAction
        };
    }, [typedSchema, globalConfig]);

    // 内部状态维护文件列表
    const [fileList, setFileList] = useState<FileItem[]>(value || []);

    const notifyChange = (newList: FileItem[]) => {
        setFileList(newList);
        onChange?.(newList);
        if (typedSchema.$change && events?.[typedSchema.$change]) {
            events[typedSchema.$change](newList, eventContext);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        if (!files.length) return;

        // 容量控制
        if (fileList.length + files.length > config.maxCount) {
            Toast.show(`最多只能上传 ${config.maxCount} 个文件`);
            return;
        }

        // 大小校验
        if (config.maxSize) {
            const overSizeFile = files.find(f => f.size > config.maxSize!);
            if (overSizeFile) {
                Toast.show(`${overSizeFile.name} 超过最大限制`);
                return;
            }
        }

        const newItems: FileItem[] = files.map(file => ({
            file,
            name: file.name,
            type: file.type,
            status: config.uploadAction ? 'uploading' : 'success'
        }));

        let currentList = [...fileList, ...newItems];
        notifyChange(currentList);

        // 如果全局配置了 uploadAction，执行异步上传
        if (config.uploadAction) {
            for (let i = 0; i < newItems.length; i++) {
                const item = newItems[i];
                try {
                    const result = await config.uploadAction(item.file!);
                    // 上传成功，更新状态并赋予远端标识 (如 url)
                    item.status = 'success';
                    item.url = typeof result === 'string' ? result : result.url;
                } catch (err) {
                    item.status = 'error';
                }
            }
            notifyChange([...currentList]);
        }

        // 重置 input 以允许重复上传同名文件
        if (inputRef.current) inputRef.current.value = '';
    };

    const removeFile = (index: number) => {
        const newList = [...fileList];
        newList.splice(index, 1);
        notifyChange(newList);
    };

    const isImage = (type: string, name: string) =>
        type.startsWith('image/') || /\.(jpg|jpeg|png|gif|webp)$/i.test(name);

    return (
        <div className="w-full">
            {/* 隐藏的 input */}
            <input
                ref={inputRef}
                type="file"
                className="hidden"
                multiple={config.multiple}
                accept={config.accept?.join(',')}
                disabled={config.disabled}
                onChange={handleFileChange}
            />

            {/* 文件列表渲染区域 */}
            <div className="flex flex-wrap gap-2 mb-2">
                {fileList.map((item, index) => (
                    <div
                        key={index}
                        className="file-item relative w-20 h-20 border border-border rounded-sm overflow-hidden flex flex-col items-center justify-center bg-bg-input-subtle"
                    >
                        {isImage(item.type, item.name) ? (
                            <img
                                src={item.url || (item.file ? URL.createObjectURL(item.file) : '')}
                                className="w-full h-full object-cover"
                                alt={item.name}
                            />
                        ) : (
                            // 非图片文件展示通用图标
                            <div className="flex flex-col items-center p-2">
                                <span className="text-2xl text-text-disabled">📄</span>
                                <span className="text-footer w-full truncate text-center mt-1 text-text-label-sub">
        {item.name}
        </span>
                            </div>
                        )}

                        {/* 状态蒙层 (加载中/失败) */}
                        {item.status === 'uploading' && (
                            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                                <span
                                    className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></span>
                            </div>
                        )}
                        {item.status === 'error' && (
                            <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
                                <span className="text-red-500 text-xs">失败</span>
                            </div>
                        )}

                        {/* 删除按钮 */}
                        {!config.disabled && (
                            <div
                                className="absolute top-0 right-0 bg-black/50 text-white w-5 h-5 flex items-center justify-center rounded-bl text-xs cursor-pointer"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    removeFile(index);
                                }}
                            >
                                ✕
                            </div>
                        )}
                    </div>
                ))}

                {/* 上传触发按钮 */}
                {!config.disabled && fileList.length < config.maxCount && (
                    <div
                        className="file-upload-trigger w-20 h-20 border-2 border-dashed border-border-dashed rounded-sm flex flex-col items-center justify-center text-text-disabled cursor-pointer transition"
                        onClick={() => inputRef.current?.click()}
                    >
                        <span className="text-2xl font-light">+</span>
                    </div>
                )}

                {/* 禁用状态提示 */}
                {config.disabled && fileList.length === 0 && (
                    <div
                        className="file-upload-trigger w-20 h-20 border-2 border-border-dashed rounded-sm flex flex-col items-center justify-center text-text-disabled opacity-50 cursor-not-allowed"
                    >
                        <span className="text-2xl font-light">🚫</span>
                        <span className="text-xs mt-1">已禁用</span>
                    </div>
                )}
            </div>

            {/* 补充提示信息 */}
            {config.accept && config.accept.length > 0 && (
                <div className="text-xs text-gray-400">
                    支持格式: {config.accept.join(', ')}
                </div>
            )}
        </div>
    );
};