import { createBehavior, createResource } from '@designable/core';
import type { DnFC } from '@designable/react';
import { Upload, Button } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { fileUploadSchema } from './setting';
import './styles.css';

export interface IBusinessFileUploadProps {
  id?: string;
  name?: string;
  title?: string;
  span?: number;
  layout?: 'horizontal' | 'vertical';
  value?: any;
  onChange?: (value: any) => void;
  disabled?: boolean;
  hidden?: boolean;
  multiple?: boolean;
  accept?: string;
  maxCount?: number;
  classNames?: string;
  $change?: string;
}

/**
 * BusinessFileUpload - 文件上传业务组件
 */
export const BusinessFileUpload: DnFC<IBusinessFileUploadProps> = (props) => {
  const {
    title,
    span,
    layout,
    value,
    onChange,
    disabled,
    hidden,
    multiple,
    accept,
    maxCount,
    classNames,
    ...engineProps
  } = props;

  const spanClass = `grid-item-span-${span || 24}`;

  if (hidden) {
    return null;
  }

  const uploadProps: any = {
    disabled,
    multiple,
    accept,
    maxCount,
    fileList: value ? (Array.isArray(value) ? value : [value]) : [],
    onChange: (info: any) => {
      onChange?.(info.fileList);
    },
  };

  return (
    <div
      {...engineProps}
      className={`custom-file-upload-wrapper ${spanClass}${classNames ? ' ' + classNames : ''}`}
    >
      {layout === 'horizontal' ? (
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ width: 100, marginRight: 8, flexShrink: 0 }}>{title}</span>
          <Upload {...uploadProps}>
            <Button>
              <UploadOutlined /> 选择文件
            </Button>
          </Upload>
        </div>
      ) : (
        <div style={{ marginBottom: 8 }}>
          <div style={{ marginBottom: 4, fontWeight: 500 }}>{title}</div>
          <Upload {...uploadProps}>
            <Button>
              <UploadOutlined /> 选择文件
            </Button>
          </Upload>
        </div>
      )}
    </div>
  );
};

// Behavior 定义
BusinessFileUpload.Behavior = createBehavior({
  name: 'BusinessFileUpload',
  selector: (node) => node.componentName === 'BusinessFileUpload',
  designerProps: {
    droppable: false,
    propsSchema: {
      type: 'object',
      properties: {
        ...fileUploadSchema,
      },
    },
  },
});

// Resource 定义
BusinessFileUpload.Resource = createResource({
  icon: 'UploadSource',
  title: '文件上传',
  elements: [
    {
      componentName: 'BusinessFileUpload',
      props: {
        title: '文件上传',
        name: `file_${Math.random().toString(36).substring(2, 8)}`,
        type: 'file',
        span: 24,
        layout: 'vertical',
        multiple: false,
        maxCount: 1,
      },
    },
  ],
});
