import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';


/**
 * 文本类表单 Mock 数据
 * 测试 text 类型的各种属性
 */

// 基础文本输入
export const textFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'basic_text',
    title: '基础文本输入',
    children: [
      {
        type: 'text',
        name: 'username',
        title: '用户名',
        placeholder: '请输入用户名',
        allowClear: true,
      },
      {
        type: 'text',
        name: 'email',
        title: '邮箱',
        placeholder: 'example@email.com',
        allowClear: true,
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'validation_text',
    title: '带校验的文本输入',
    children: [
      {
        type: 'text',
        name: 'phone',
        title: '手机号',
        placeholder: '请输入11位手机号',
        rules: [
          { required: true, message: '手机号必填' },
          { pattern: /^1[3-9]\d{9}$/, message: '手机号格式不正确' },
        ],
      },
      {
        type: 'text',
        name: 'id_card',
        title: '身份证号',
        placeholder: '请输入18位身份证号',
        rules: [
          { required: true, message: '身份证号必填' },
          { len: 18, message: '身份证号必须18位' },
        ],
      },
      {
        type: 'text',
        name: 'nickname',
        title: '昵称',
        placeholder: '2-10个字符',
        rules: [
          { min: 2, message: '昵称至少2个字符' },
          { max: 10, message: '昵称最多10个字符' },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'disabled_text',
    title: '特殊属性文本',
    children: [
      {
        type: 'text',
        name: 'readonly_field',
        title: '只读字段',
        disabled: true,
        placeholder: '此字段不可编辑',
      },
      {
        type: 'text',
        name: 'with_prefix_suffix',
        title: '带前后缀',
        prefix: '¥',
        suffix: '元',
        placeholder: '请输入金额',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'textarea_block',
    title: '文本域输入',
    children: [
      {
        type: 'textArea',
        name: 'description',
        title: '描述',
        placeholder: '请输入详细描述信息',
        rows: 4,
      },
      {
        type: 'textArea',
        name: 'feedback',
        title: '反馈意见',
        placeholder: '请输入您的反馈意见(至少10个字)',
        rows: 5,
        rules: [
          { required: true, message: '反馈意见必填' },
          { min: 10, message: '至少输入10个字符' },
        ],
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'number_block',
    title: '数字输入',
    children: [
      {
        type: 'number',
        name: 'age',
        title: '年龄',
        placeholder: '请输入年龄',
        min: 0,
        max: 150,
      },
      {
        type: 'number',
        name: 'score',
        title: '分数',
        placeholder: '请输入分数(0-100)',
        min: 0,
        max: 100,
        rules: [
          { required: true, message: '分数必填' },
        ],
      },
    ],
  },
];

export const textFormEvents: FormEvents = {
  ON_USERNAME_CHANGE: (val) => {
    console.log('用户名变更:', val);
  },
  ON_PHONE_CHANGE: (val, { setValue }) => {
    console.log('手机号变更:', val);
    // 自动格式化手机号
    const formatted = val.replace(/\s/g, '').replace(/(\d{3})(\d{4})(\d{4})/, '$1 $2 $3');
    if (val.length <= 13) {
      setValue('phone', formatted);
    }
  },
};

export const textFormDataSources: DataSourceFetchers = {};

export const textFormDefaultValues = {
  basic_text: {
    username: 'testuser',
  },
  validation_text: {
    phone: '138 0000 0000',
  },
  disabled_text: {
    readonly_field: '只读内容',
  },
  textarea_block: {
    description: '这是一段默认描述',
  },
  number_block: {
    age: 25,
    score: 90,
  },
};
