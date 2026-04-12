/**
 * DTextArea 多行文本组件
 * 基于 Ant Design V4 Input.TextArea 组件封装
 */

import { Input } from 'antd';
import type { TTextArea, FormEventContext, FormEvents } from '../../form-type';

interface DTextAreaProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TTextArea;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DTextArea = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DTextAreaProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    onChange?.(val); // 通知 antd form 更新状态

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](val, eventContext);
    }
  };

  return (
    <Input.TextArea
      placeholder={schema.placeholder}
      value={value}
      onChange={handleChange}
      disabled={schema.disabled}
      allowClear={schema.allowClear}
      rows={schema.rows}
    />
  );
};
