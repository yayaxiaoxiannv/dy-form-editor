import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';

/**
 * 容器类表单 Mock 数据
 * 测试 formBlock 类型的混合子元素
 * 注意: 根据类型定义,formBlock 的 children 不支持嵌套 formBlock
 */

export const formBlockFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'single_container',
    title: '单层容器',
    children: [
      {
        type: 'text',
        name: 'title',
        title: '标题',
        placeholder: '请输入标题',
        rules: [{ required: true, message: '标题必填' }],
      },
      {
        type: 'text',
        name: 'description',
        title: '描述',
        placeholder: '请输入描述信息',
      },
      {
        type: 'select',
        name: 'category',
        title: '分类',
        mode: 'single',
        $datasource: 'GET_CATEGORY_LIST',
        placeholder: '请选择分类',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'mixed_container',
    title: '混合子元素容器',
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
        $datasource: 'GET_PROJECT_TYPE_LIST',
        placeholder: '请选择项目类型',
      },
      {
        type: 'dateRange',
        name: 'project_duration',
        title: '项目周期',
        start: 'start_date',
        end: 'end_date',
        allowClear: true,
      },
      {
        type: 'file',
        name: 'project_files',
        title: '项目文件',
        multiple: true,
        maxCount: 3,
        accept: ['.pdf', '.doc', '.docx'],
      },
      {
        type: 'table',
        name: 'team_members',
        title: '团队成员',
        bordered: true,
        canInsert: false,
        columns: [
          {
            name: 'name',
            title: '姓名',
            width: 120,
            type: 'text',
          },
          {
            name: 'role',
            title: '角色',
            width: 150,
            type: 'select',
            $datasource: 'GET_ROLE_LIST',
          },
        ],
      },
    ],
  },
];

export const formBlockFormEvents: FormEvents = {
  ON_TITLE_CHANGE: (val) => {
    console.log('标题变更:', val);
  },
  ON_NAME_CHANGE: (val) => {
    console.log('姓名变更:', val);
  },
  ON_PROJECT_CHANGE: (val) => {
    console.log('项目名称变更:', val);
  },
};

export const formBlockFormDataSources: DataSourceFetchers = {
  GET_CATEGORY_LIST: async () => [
    { label: '分类 A', value: 'a' },
    { label: '分类 B', value: 'b' },
    { label: '分类 C', value: 'c' },
  ],
  GET_PROJECT_TYPE_LIST: async () => [
    { label: 'Web 应用', value: 'web' },
    { label: '移动应用', value: 'mobile' },
    { label: '桌面应用', value: 'desktop' },
  ],
  GET_ROLE_LIST: async () => [
    { label: '开发', value: 'dev' },
    { label: '测试', value: 'qa' },
    { label: '设计', value: 'design' },
  ],
};

export const formBlockFormDefaultValues = {
  single_container: {
    title: '示例标题',
    category: 'a',
  },
  mixed_container: {
    project_name: '示例项目',
  },
};
