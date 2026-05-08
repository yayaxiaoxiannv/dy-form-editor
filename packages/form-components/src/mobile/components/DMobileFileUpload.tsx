/**
 * DMobileFileUpload 移动端文件上传组件
 * 基于 Ant Design Upload 组件封装，采用 picture-card 样式
 *
 * 设计思路同桌面端：Upload 纯作为文件选择器，beforeUpload 返回 false，
 * 上传/删除通过 onChange 手动控制。
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Upload, message } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { validateFileType } from '../../form-type';
import type { TFileUpload, FormEventContext, FormEvents, FileItem } from '../../form-type';
import type { UploadProps } from 'antd/es/upload/interface';

interface DMobileFileUploadProps {
  value?: string | string[];
  onChange?: (val: any) => void;
  schema: TFileUpload;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DMobileFileUpload = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DMobileFileUploadProps) => {
  const [fileList, setFileList] = useState<FileItem[]>([]);

  const fileCodes: string[] = useMemo(() => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  }, [value]);

  /** 挂载时触发回显 */
  useEffect(() => {
    if (fileCodes.length > 0 && schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](fileCodes, eventContext);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** 值被重置时清空 */
  useEffect(() => {
    if (!value || (Array.isArray(value) && value.length === 0)) {
      setFileList([]);
    }
  }, [value]);

  /** 上传 */
  const handleUpload = useCallback(async (file: File) => {
    if (!events?.onFileUpload) {
      message.warning('未注册上传方法 (events.onFileUpload)');
      return;
    }
    try {
      const result = await events.onFileUpload(file, eventContext!);
      const fileItem: FileItem = {
        fileCode: result.fileCode || result,
        name: result.name || file.name,
        url: result.url,
        size: result.size || file.size,
        type: result.type || file.type,
      };
      setFileList(prev => {
        const next = [...prev, fileItem];
        const codes = next.map(f => f.fileCode);
        onChange?.(schema.multiple ? codes : codes[0] || '');
        return next;
      });
      message.success('上传成功');
    } catch (e: any) {
      message.error(e?.message || '上传失败');
    }
  }, [events, eventContext, schema.multiple, onChange]);

  /** 删除 */
  const handleRemove = useCallback(async (fileItem: FileItem) => {
    if (events?.onFileRemove) {
      try {
        await events.onFileRemove(fileItem, eventContext!);
      } catch (e: any) {
        message.error(e?.message || '删除失败');
        return;
      }
    }
    setFileList(prev => {
      const next = prev.filter(f => f.fileCode !== fileItem.fileCode);
      const codes = next.map(f => f.fileCode);
      onChange?.(schema.multiple ? codes : codes[0] || '');
      return next;
    });
  }, [events, eventContext, schema.multiple, onChange]);

  const antdFileList = useMemo(() => {
    return fileList.map(item => ({
      uid: item.fileCode,
      name: item.name,
      status: 'done' as const,
      url: item.url,
    }));
  }, [fileList]);

  /**
   * antd Upload 的 onChange
   * beforeUpload 返回 false 后，文件会以 status: 'uploading' 进入 fileList，
   * 我们在此处理上传和删除。
   */
  const onUploadChange: UploadProps['onChange'] = useCallback(({ file }) => {
    if ((file as any).originFileObj) {
      const rawFile = (file as any).originFileObj as File;
      // 文件类型校验
      if (schema.accept?.length && !validateFileType(rawFile, schema.accept)) {
        message.error(schema.acceptMessage || `仅支持 ${schema.accept.join(', ')} 格式的文件`);
        return;
      }
      handleUpload(rawFile);
    }
  }, [schema.accept, schema.acceptMessage, handleUpload]);

  const onRemove = useCallback((file: any) => {
    const item = fileList.find(f => f.fileCode === file.uid);
    if (item) handleRemove(item);
  }, [fileList, handleRemove]);

  const showUploadBtn = !schema.disabled && (!schema.maxCount || fileList.length < schema.maxCount);

  return (
    <Upload
      disabled={schema.disabled}
      multiple={schema.multiple}
      maxCount={schema.maxCount}
      fileList={antdFileList}
      onChange={onUploadChange}
      onRemove={onRemove}
      beforeUpload={() => false}
      listType="picture-card"
      style={{ width: '100%' }}
    >
      {showUploadBtn && (
        <div>
          <PlusOutlined />
          <div style={{ marginTop: 8 }}>上传</div>
        </div>
      )}
    </Upload>
  );
};
