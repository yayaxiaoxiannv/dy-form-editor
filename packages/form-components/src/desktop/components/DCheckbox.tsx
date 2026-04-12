/**
 * DCheckbox 多选框组件
 * 基于 Ant Design V4 Checkbox 组件封装
 * 支持多选、全选功能
 */

import { Checkbox } from 'antd';
import type { TCheckbox, FormEventContext, FormEvents } from '../../form-type';

interface DCheckboxProps {
  value?: any;
  onChange?: (val: any) => void;
  schema: TCheckbox;
  eventContext?: FormEventContext;
  events?: FormEvents;
}

export const DCheckbox = ({
  value,
  onChange,
  schema,
  eventContext,
  events,
}: DCheckboxProps) => {
  // 确保值为数组
  const currentValue: string[] = Array.isArray(value) ? value : [];

  const handleChange = (checkedValues: string[]) => {
    onChange?.(checkedValues);

    // 触发自定义联动事件
    if (schema.$change && events?.[schema.$change] && eventContext) {
      events[schema.$change](checkedValues, eventContext);
    }
  };

  const handleCheckAllChange = (e: any) => {
    const checked = e.target.checked;
    if (checked) {
      // 全选：选择所有未禁用的选项
      const allValues = schema.datasource
        ?.filter((opt) => !opt.disabled)
        .map((opt) => opt.value) || [];
      onChange?.(allValues);
    } else {
      // 取消全选
      onChange?.([]);
    }
  };

  // 检查是否所有选项都已选中（用于全选复选框状态）
  const allChecked = schema.datasource
    ?.filter((opt) => !opt.disabled)
    .every((opt) => currentValue.includes(opt.value));

  // 检查是否有部分选项被选中（用于全选复选框的 indeterminate 状态）
  const indeterminate =
    currentValue.length > 0 &&
    !allChecked &&
    schema.datasource?.some((opt) => !opt.disabled && currentValue.includes(opt.value));

  return (
    <div>
      {schema.useCheckAll && (
        <div style={{ marginBottom: 8 }}>
          <Checkbox
            checked={allChecked}
            indeterminate={indeterminate}
            onChange={handleCheckAllChange}
            disabled={schema.disabled}
          >
            全选
          </Checkbox>
        </div>
      )}
      <Checkbox.Group value={currentValue} onChange={handleChange as any}>
        {schema.datasource?.map((option) => (
          <Checkbox
            key={option.value}
            value={option.value}
            disabled={option.disabled || schema.disabled}
          >
            {option.label}
          </Checkbox>
        ))}
      </Checkbox.Group>
    </div>
  );
};
