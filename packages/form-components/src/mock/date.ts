import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';

/**
 * 日期类表单 Mock 数据
 * 测试 date 和 dateRange 类型的各种属性
 */

export const dateFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'basic_date',
    title: '基础日期选择',
    children: [
      {
        type: 'date',
        name: 'birthday',
        title: '出生日期',
        picker: 'date',
        placeholder: '请选择日期',
        allowClear: true,
      },
      {
        type: 'date',
        name: 'start_month',
        title: '开始月份',
        picker: 'month',
        placeholder: '请选择月份',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'date_picker_modes',
    title: '不同选择器模式',
    children: [
      {
        type: 'date',
        name: 'week_picker',
        title: '周选择',
        picker: 'week',
        placeholder: '请选择周',
      },
      {
        type: 'date',
        name: 'year_picker',
        title: '年选择',
        picker: 'year',
        placeholder: '请选择年份',
      },
      {
        type: 'date',
        name: 'date_with_format',
        title: '自定义格式',
        picker: 'date',
        format: 'YYYY年MM月DD日',
        placeholder: '请选择日期',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'date_range',
    title: '日期范围选择',
    children: [
      {
        type: 'dateRange',
        name: 'date_range',
        title: '时间范围',
        start: 'start_date',
        end: 'end_date',
        placeholder: '开始日期',
        allowClear: true,
      },
      {
        type: 'dateRange',
        name: 'month_range',
        title: '月份范围',
        picker: 'month',
        start: 'start_month',
        end: 'end_month',
        placeholder: '开始日期',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'disabled_date',
    title: '特殊属性日期',
    children: [
      {
        type: 'date',
        name: 'disabled_date_field',
        title: '禁用日期字段',
        picker: 'date',
        disabled: true,
      },
    ],
  },
];

export const dateFormEvents: FormEvents = {
  ON_BIRTHDAY_CHANGE: (val) => {
    console.log('出生日期变更:', val);
  },
  ON_DATE_RANGE_CHANGE: (val, { getValue }) => {
    console.log('日期范围变更:', val);
    const start = getValue('date_range.start_date');
    const end = getValue('date_range.end_date');
    if (start && end) {
      console.log(`从 ${start} 到 ${end}`);
    }
  },
};

export const dateFormDataSources: DataSourceFetchers = {};

export const dateFormDefaultValues = {
  basic_date: {
    birthday: '1990-01-01',
  },
};
