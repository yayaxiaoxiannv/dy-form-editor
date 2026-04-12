import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';

/**
 * 组合表单 Mock 数据
 * 每组包含多种组件类型组合,测试真实业务场景
 */

// 第一组: 文本 + 选项
export const textSelectCombination: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'employee_info',
    title: '员工信息',
    children: [
      {
        type: 'text',
        name: 'name',
        title: '姓名',
        placeholder: '请输入姓名',
        rules: [{ required: true, message: '姓名必填' }],
      },
      {
        type: 'select',
        name: 'gender',
        title: '性别',
        mode: 'single',
      },
      {
        type: 'text',
        name: 'phone',
        title: '手机号',
        placeholder: '请输入手机号',
        rules: [
          { required: true, message: '手机号必填' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' },
        ],
      },
      {
        type: 'select',
        name: 'department',
        title: '部门',
        mode: 'single',
        $datasource: 'GET_DEPT_LIST',
        placeholder: '请选择部门',
      },
      {
        type: 'select',
        name: 'position',
        title: '职位',
        mode: 'single',
      },
    ],
  },
];

// 第二组: 日期 + 文件
export const dateFileCombination: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'contract_info',
    title: '合同信息',
    children: [
      {
        type: 'text',
        name: 'contract_name',
        title: '合同名称',
        placeholder: '请输入合同名称',
        rules: [{ required: true, message: '合同名称必填' }],
      },
      {
        type: 'dateRange',
        name: 'contract_period',
        title: '合同期限',
        start: 'start_date',
        end: 'end_date',
        allowClear: true,
      },
      {
        type: 'date',
        name: 'sign_date',
        title: '签署日期',
        picker: 'date',
        placeholder: '请选择签署日期',
      },
      {
        type: 'file',
        name: 'contract_file',
        title: '合同文件',
        multiple: false,
        accept: ['.pdf', '.doc', '.docx'],
        placeholder: '请上传合同文件',
      },
      {
        type: 'file',
        name: 'attachments',
        title: '附件',
        multiple: true,
        maxCount: 5,
        accept: ['image/*', '.pdf'],
        placeholder: '可上传多个附件',
      },
    ],
  },
];

// 第三组: 表格 + 容器
export const tableFormBlockCombination: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'project_info',
    title: '项目信息',
    children: [
      {
        type: 'text',
        name: 'project_name',
        title: '项目名称',
        placeholder: '请输入项目名称',
        rules: [{ required: true, message: '项目名称必填' }],
      },
      {
        type: 'select',
        name: 'project_type',
        title: '项目类型',
        mode: 'single',
      },
      {
        type: 'table',
        name: 'milestones',
        title: '里程碑',
        bordered: true,
        canInsert: true,
        columns: [
          {
            name: 'name',
            title: '里程碑名称',
            width: 150,
            type: 'text',
            rules: [{ required: true, message: '必填' }],
          },
          {
            name: 'date',
            title: '计划日期',
            width: 150,
            type: 'date',
            allowClear: true,
          },
          {
            name: 'status',
            title: '状态',
            width: 120,
            type: 'select',
          },
        ],
      },
    ],
  },
];

// 第四组: 全量混合
export const fullMixCombination: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'order_form',
    title: '订单表单',
    children: [
      {
        type: 'text',
        name: 'customer_name',
        title: '客户姓名',
        placeholder: '请输入客户姓名',
        rules: [{ required: true, message: '客户姓名必填' }],
      },
      {
        type: 'text',
        name: 'customer_phone',
        title: '联系电话',
        placeholder: '请输入联系电话',
        rules: [{ required: true, message: '联系电话必填' }],
      },
      {
        type: 'select',
        name: 'customer_level',
        title: '客户等级',
        mode: 'single',
      },
      {
        type: 'date',
        name: 'order_date',
        title: '订单日期',
        picker: 'date',
        allowClear: true,
      },
      {
        type: 'dateRange',
        name: 'delivery_range',
        title: '期望交付时间',
        start: 'delivery_start',
        end: 'delivery_end',
      },
      {
        type: 'table',
        name: 'order_items',
        title: '订单明细',
        bordered: true,
        canInsert: true,
        columns: [
          {
            name: 'product',
            title: '产品',
            width: 150,
            type: 'select',
            $datasource: 'GET_PRODUCT_LIST',
            rules: [{ required: true, message: '产品必选' }],
          },
          {
            name: 'quantity',
            title: '数量',
            width: 100,
            type: 'text',
            rules: [{ pattern: /^\d+$/, message: '数量必须为数字' }],
          },
          {
            name: 'price',
            title: '单价',
            width: 100,
            type: 'text',
          },
        ],
      },
      {
        type: 'file',
        name: 'order_attachment',
        title: '订单附件',
        multiple: true,
        maxCount: 3,
        accept: ['.pdf', '.doc', '.docx', '.xls', '.xlsx'],
      },
    ],
  },
];

// 组合表单统一导出
export const combinationsFormSchema: TFormBlock[] = [
  ...textSelectCombination,
  ...dateFileCombination,
  ...tableFormBlockCombination,
  ...fullMixCombination,
];

export const combinationsFormEvents: FormEvents = {
  ON_NAME_CHANGE: (val) => {
    console.log('姓名变更:', val);
  },
  ON_CONTRACT_CHANGE: (val) => {
    console.log('合同变更:', val);
  },
  ON_PROJECT_CHANGE: (val) => {
    console.log('项目变更:', val);
  },
  ON_ORDER_CHANGE: (val) => {
    console.log('订单变更:', val);
  },
};

export const combinationsFormDataSources: DataSourceFetchers = {
  GET_DEPT_LIST: async () => [
    { label: '研发部', value: 'rd' },
    { label: '产品部', value: 'product' },
    { label: '设计部', value: 'design' },
  ],
  GET_PRODUCT_LIST: async () => [
    { label: '产品 A', value: 'product_a' },
    { label: '产品 B', value: 'product_b' },
    { label: '产品 C', value: 'product_c' },
  ],
};

export const combinationsFormDefaultValues = {
  employee_info: {
    name: '张三',
    gender: 'male',
  },
  contract_info: {
    contract_name: '示例合同',
  },
  project_info: {
    project_name: '示例项目',
  },
  order_form: {
    customer_name: '李四',
    customer_level: 'vip',
  },
};
