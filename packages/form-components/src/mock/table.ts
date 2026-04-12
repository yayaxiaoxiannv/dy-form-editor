import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';


/**
 * 表格类表单 Mock 数据
 * 测试 table 类型的可编辑列配置
 * 包含本地 datasource 和远程$datasource 两种情况
 */

export const tableFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'basic_table',
    title: '基础表格（本地数据源）',
    children: [
      {
        type: 'table',
        name: 'employee_list',
        title: '员工列表',
        bordered: true,
        canInsert: true,
        columns: [
          {
            name: 'name',
            title: '姓名',
            width: 120,
            type: 'text',
            rules: [{ required: true, message: '姓名必填' }],
          },
          {
            name: 'email',
            title: '邮箱',
            width: 200,
            type: 'text',
            rules: [{ pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: '邮箱格式不正确' }],
          },
          {
            name: 'department',
            title: '部门',
            width: 150,
            type: 'select',
            // 本地数据源
            datasource: [
              { label: '研发部', value: 'rd' },
              { label: '产品部', value: 'product' },
              { label: '设计部', value: 'design' },
              { label: '测试部', value: 'qa' },
              { label: '运营部', value: 'ops' },
            ],
          },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'remote_table',
    title: '远程数据源表格（$datasource）',
    children: [
      {
        type: 'table',
        name: 'order_items',
        title: '订单项',
        bordered: true,
        canInsert: true,
        columns: [
          {
            name: 'product',
            title: '产品',
            width: 200,
            type: 'select',
            // 远程数据源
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
            name: 'warehouse',
            title: '仓库',
            width: 150,
            type: 'select',
            // 远程数据源
            $datasource: 'GET_WAREHOUSE_LIST',
          },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'mixed_table',
    title: '混合数据源表格（本地 + 远程）',
    children: [
      {
        type: 'table',
        name: 'project_tasks',
        title: '项目任务',
        bordered: true,
        canInsert: true,
        columns: [
          {
            name: 'task_name',
            title: '任务名称',
            width: 150,
            type: 'text',
            rules: [{ required: true, message: '任务名称必填' }],
          },
          {
            name: 'assignee',
            title: '负责人',
            width: 120,
            type: 'select',
            // 本地数据源
            datasource: [
              { label: '张三', value: 'zhangsan' },
              { label: '李四', value: 'lisi' },
              { label: '王五', value: 'wangwu' },
            ],
          },
          {
            name: 'status',
            title: '状态',
            width: 100,
            type: 'select',
            // 本地数据源
            datasource: [
              { label: '未开始', value: 'pending' },
              { label: '进行中', value: 'in_progress' },
              { label: '已完成', value: 'completed' },
            ],
          },
          {
            name: 'priority',
            title: '优先级',
            width: 100,
            type: 'select',
            // 远程数据源
            $datasource: 'GET_PRIORITY_LIST',
          },
        ],
      },
    ],
  },
];

export const tableFormEvents: FormEvents = {
  ON_EMPLOYEE_CHANGE: (val) => {
    console.log('员工列表变更:', val);
  },
  ON_ORDER_CHANGE: (val) => {
    console.log('订单变更:', val);
  },
  ON_TASK_CHANGE: (val) => {
    console.log('任务变更:', val);
  },
};

export const tableFormDataSources: DataSourceFetchers = {
  GET_PRODUCT_LIST: async () => [
    { label: '产品 A', value: 'product_a' },
    { label: '产品 B', value: 'product_b' },
    { label: '产品 C', value: 'product_c' },
  ],
  GET_WAREHOUSE_LIST: async () => [
    { label: '北京仓库', value: 'bj_warehouse' },
    { label: '上海仓库', value: 'sh_warehouse' },
    { label: '广州仓库', value: 'gz_warehouse' },
  ],
  GET_PRIORITY_LIST: async () => [
    { label: '低', value: 'low' },
    { label: '中', value: 'medium' },
    { label: '高', value: 'high' },
  ],
};

export const tableFormDefaultValues = {
  basic_table: {
    employee_list: [
      { name: '张三', email: 'zhangsan@example.com', department: 'rd' },
      { name: '李四', email: 'lisi@example.com', department: 'product' },
    ],
  },
  remote_table: {
    order_items: [
      { product: 'product_a', quantity: '10', warehouse: 'bj_warehouse' },
      { product: 'product_b', quantity: '20', warehouse: 'sh_warehouse' },
    ],
  },
  mixed_table: {
    project_tasks: [
      { task_name: '任务 1', assignee: 'zhangsan', status: 'in_progress', priority: 'high' },
      { task_name: '任务 2', assignee: 'lisi', status: 'pending', priority: 'medium' },
    ],
  },
};
