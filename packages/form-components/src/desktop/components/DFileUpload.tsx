/**
 * DFileUpload 文件上传组件
 * 基于 Ant Design Upload 组件封装
 */

import { Upload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import type { TFileUpload, FormEventContext, FormEvents } from '../../form-type';

interface DFileUploadProps {
  value?: any;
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
  const handleChange = (info: any) => {
    const fileList = info.fileList;
    onChange?.(fileList);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](fileList, eventContext);
    }
  };

  return (
    <Upload
      disabled={schema.disabled}
      multiple={schema.multiple}
      maxCount={schema.maxCount}
      fileList={value ? (Array.isArray(value) ? value : [value]) : []}
      onChange={handleChange}
    >
      <Button disabled={schema.disabled}>
        <UploadOutlined /> 选择文件
      </Button>
    </Upload>
  );
};
