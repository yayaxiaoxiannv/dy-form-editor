import type { TFormBlock, FormEvents, DataSourceFetchers } from '../form-type';

/**
 * 文件类表单 Mock 数据
 * 测试 file 类型的各种属性
 */
export const fileFormSchema: TFormBlock[] = [
  {
    type: 'formBlock',
    name: 'basic_file',
    title: '基础文件上传',
    children: [
      {
        type: 'file',
        name: 'avatar',
        title: '头像上传',
        multiple: false,
        accept: ['image/*'],
        placeholder: '请上传头像',
      },
      {
        type: 'file',
        name: 'resume',
        title: '简历上传',
        multiple: false,
        accept: ['.pdf', '.doc', '.docx'],
        placeholder: '请上传 PDF 或 Word 文档',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'multiple_file',
    title: '多文件上传',
    children: [
      {
        type: 'file',
        name: 'attachments',
        title: '附件上传',
        multiple: true,
        maxCount: 5,
        accept: ['image/*', '.pdf', '.doc', '.docx', '.xls', '.xlsx'],
        placeholder: '可上传多个附件,最多5个',
      },
      {
        type: 'file',
        name: 'photos',
        title: '照片上传',
        multiple: true,
        maxCount: 9,
        accept: ['image/*'],
        placeholder: '可上传多张照片,最多9张',
      },
    ],
  },
  {
    type: 'formBlock',
    name: 'file_restrictions',
    title: '文件限制属性',
    children: [
      {
        type: 'file',
        name: 'video_upload',
        title: '视频上传',
        multiple: false,
        accept: ['video/*'],
        placeholder: '请上传视频文件',
      },
      {
        type: 'file',
        name: 'audio_upload',
        title: '音频上传',
        multiple: false,
        accept: ['audio/*'],
        placeholder: '请上传音频文件',
      },
      {
        type: 'file',
        name: 'disabled_file',
        title: '禁用文件上传',
        multiple: false,
        disabled: true,
        placeholder: '此字段已禁用',
      },
    ],
  },
];

export const fileFormEvents: FormEvents = {
  ON_AVATAR_CHANGE: (val) => {
    console.log('头像变更:', val);
  },
  ON_ATTACHMENTS_CHANGE: (val) => {
    console.log('附件变更:', val);
    if (val && val.length > 3) {
      console.warn('附件数量较多');
    }
  },
};

export const fileFormDataSources: DataSourceFetchers = {};

export const fileFormDefaultValues = {};
