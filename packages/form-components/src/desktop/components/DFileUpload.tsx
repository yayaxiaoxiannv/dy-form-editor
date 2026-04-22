/**
 * DFileUpload 文件上传组件（桌面端）
 * 基于 Ant Design Upload 组件封装
 *
 * 设计思路：Upload 组件纯粹作为文件选择器，beforeUpload 返回 false 阻止内部上传，
 * 所有上传/删除逻辑通过 onChange 手动控制。
 *
 * 数据流：
 * - value: string | string[] (fileCode)
 * - 回显：挂载时通过 $change 将 fileCode 传给业务端，业务端获取详情后通过 context.setValue 回写
 * - 上传/删除：通过 events 中的约定方法注入（onFileUpload / onFileRemove）
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Upload, Button, message } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { validateFileType } from '../../form-type';
import type { TFileUpload, FormEventContext, FormEvents, FileItem } from '../../form-type';
import type { UploadProps } from 'antd/es/upload/interface';

interface DFileUploadProps {
  value?: string | string[];
  onChange?: (val: any) => void;
  schema: TFileUpload;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DFileUpload = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DFileUploadProps) => {
  /** 组件内部维护的文件详情列表 */
  const [fileList, setFileList] = useState<FileItem[]>([]);

  /** 规范化 value 为 string[] */
  const fileCodes: string[] = useMemo(() => {
    if (!value) return [];
    return Array.isArray(value) ? value : [value];
  }, [value]);

  /** 挂载时触发回显：通过 $change 将 fileCode 传给业务端 */
  useEffect(() => {
    if (fileCodes.length > 0 && schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](fileCodes, eventContext);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** 当 value 被外部重置（如 resetFields），清空 fileList */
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

  /** antd Upload fileList：done 状态用于回显，uploading 用于新选中的文件 */
  const antdFileList = useMemo(() => {
    return fileList.map(item => ({
      uid: item.fileCode,
      name: item.name,
      status: 'done' as const,
      url: item.url,
      size: item.size,
      type: item.type,
    }));
  }, [fileList]);

  /**
   * antd Upload 的 onChange
   * beforeUpload 返回 false 后，文件会以 status: 'uploading' 进入 fileList，
   * 我们在此处理上传和删除。
   */
  const onUploadChange: UploadProps['onChange'] = useCallback(({ file }) => {
    // 新增文件：beforeUpload 放行后，status 为 'uploading'（因为是 beforeUpload=false 后 antd 内部状态）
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

  return (
    <Upload
      disabled={schema.disabled}
      multiple={schema.multiple}
      maxCount={schema.maxCount}
      fileList={antdFileList}
      onChange={onUploadChange}
      onRemove={onRemove}
      beforeUpload={() => false}
    >
      <Button disabled={schema.disabled}>
        <UploadOutlined /> 选择文件
      </Button>
    </Upload>
  );
};
