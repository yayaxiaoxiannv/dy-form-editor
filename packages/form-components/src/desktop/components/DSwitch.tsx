/**
 * DSwitch 开关组件
 * 基于 Ant Design Switch 组件封装
 */

import { Switch } from 'antd';
import type { TSwitch, FormEventContext, FormEvents } from '../../form-type';

interface DSwitchProps {
  value?: boolean;
  onChange?: (val: boolean) => void;
  schema: TSwitch;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DSwitch = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DSwitchProps) => {
  const handleChange = (checked: boolean) => {
    onChange?.(checked);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](checked, eventContext);
    }
  };

  return (
    <Switch
      checked={value}
      onChange={handleChange}
      disabled={schema.disabled}
    />
  );
};
