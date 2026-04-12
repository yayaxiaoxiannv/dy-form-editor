import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';


/**
 * 选项类表单 Mock 数据
 * 测试 select 类型的单选/多选/本地数据/远程数据等
 */

export const selectFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'single_select',
    title: '单选下拉框',
    children: [
      {
        type: 'select',
        name: 'gender',
        title: '性别',
        mode: 'single',
        placeholder: '请选择性别',
        datasource: [
          { label: '男', value: 'male' },
          { label: '女', value: 'female' },
          { label: '其他', value: 'other' },
        ],
      },
      {
        type: 'select',
        name: 'city',
        title: '城市',
        mode: 'single',
        showSearch: true,
        allowClear: true,
        placeholder: '请选择城市',
        datasource: [
          { label: '北京', value: 'beijing' },
          { label: '上海', value: 'shanghai' },
          { label: '广州', value: 'guangzhou' },
          { label: '深圳', value: 'shenzhen' },
          { label: '杭州', value: 'hangzhou' },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'multiple_select',
    title: '多选下拉框',
    children: [
      {
        type: 'select',
        name: 'skills',
        title: '技能',
        mode: 'multiple',
        placeholder: '请选择技能(可多选)',
        datasource: [
          { label: 'JavaScript', value: 'js' },
          { label: 'TypeScript', value: 'ts' },
          { label: 'React', value: 'react' },
          { label: 'Vue', value: 'vue' },
          { label: 'Node.js', value: 'node' },
        ],
      },
      {
        type: 'select',
        name: 'hobbies',
        title: '爱好',
        mode: 'multiple',
        showSearch: true,
        datasource: [
          { label: '阅读', value: 'reading' },
          { label: '运动', value: 'sports' },
          { label: '音乐', value: 'music' },
          { label: '旅行', value: 'travel' },
          { label: '摄影', value: 'photography' },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'remote_select',
    title: '远程数据源下拉框',
    children: [
      {
        type: 'select',
        name: 'department',
        title: '部门',
        mode: 'single',
        $datasource: 'GET_DEPT_LIST',
        placeholder: '从远程加载部门列表',
        allowClear: true,
      },
      {
        type: 'select',
        name: 'project',
        title: '项目',
        mode: 'single',
        $datasource: 'GET_PROJECT_LIST',
        placeholder: '从远程加载项目列表',
        showSearch: true,
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'disabled_select',
    title: '特殊属性下拉框',
    children: [
      {
        type: 'select',
        name: 'disabled_field',
        title: '禁用字段',
        mode: 'single',
        disabled: true,
        datasource: [
          { label: '选项1', value: 'opt1' },
          { label: '选项2', value: 'opt2' },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'radio_block',
    title: '单选组',
    children: [
      {
        type: 'radio',
        name: 'payment_method',
        title: '支付方式',
        datasource: [
          { label: '微信支付', value: 'wechat' },
          { label: '支付宝', value: 'alipay' },
          { label: '银行卡', value: 'bank_card' },
          { label: '现金', value: 'cash' },
        ],
      },
      {
        type: 'radio',
        name: 'priority',
        title: '优先级',
        datasource: [
          { label: '低', value: 'low' },
          { label: '中', value: 'medium' },
          { label: '高', value: 'high' },
          { label: '紧急', value: 'urgent', disabled: true },
        ],
      },
    ],
  },
];

export const selectFormEvents: FormEvents = {
  ON_GENDER_CHANGE: (val) => {
    console.log('性别变更:', val);
  },
  ON_SKILLS_CHANGE: (val) => {
    console.log('技能变更:', val);
  },
  ON_DEPT_CHANGE: (val) => {
    console.log('部门变更:', val);
  },
};

export const selectFormDataSources: DataSourceFetchers = {
  GET_DEPT_LIST: async () => [
    { label: '研发部', value: 'rd' },
    { label: '产品部', value: 'product' },
    { label: '设计部', value: 'design' },
    { label: '测试部', value: 'qa' },
    { label: '运营部', value: 'ops' },
  ],
  GET_PROJECT_LIST: async () => [
    { label: '项目 Alpha', value: 'alpha' },
    { label: '项目 Beta', value: 'beta' },
    { label: '项目 Gamma', value: 'gamma' },
    { label: '项目 Delta', value: 'delta' },
  ],
};

export const selectFormDefaultValues = {
  single_select: {
    gender: 'male',
  },
  multiple_select: {
    skills: ['js', 'react'],
  },
  radio_block: {
    payment_method: 'wechat',
    priority: 'medium',
  },
};
