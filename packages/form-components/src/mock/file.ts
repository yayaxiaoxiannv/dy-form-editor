import type { TFormBlock, FormEvents, DataSourceFetchers, FileItem } from '../form-type';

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
  // 回显：编辑场景，defaultValues 中有 fileCode，组件挂载时通过 $change 传给业务端
  ON_AVATAR_FETCH: async (fileCodes: string[]) => {
    console.log('回显 fileCodes:', fileCodes);
    // 业务端调接口获取文件详情，组件内部维护 fileList state
    // const details = await api.getFileDetails(fileCodes);
    // 组件 value 存 fileCode，展示通过内部 fileList 管理
  },
  // 上传：业务端实现上传逻辑，返回 { fileCode, name, url } 或 FileItem
  onFileUpload: async (file: File) => {
    console.log('上传文件:', file.name);
    // const formData = new FormData();
    // formData.append('file', file);
    // const res = await fetch('/api/upload', { method: 'POST', body: formData });
    // const data = await res.json();
    // return data; // { fileCode: 'xxx', name: 'xxx.jpg', url: 'https://...' }
    // Mock 返回
    return { fileCode: 'MOCK_' + Date.now(), name: file.name, url: '' };
  },
  // 预览
  onFilePreview: (fileItem: FileItem) => {
    console.log('预览文件:', fileItem.name);
    if (fileItem.url) {
      window.open(fileItem.url, '_blank');
    }
  },
  // 删除
  onFileRemove: async (fileItem: FileItem) => {
    console.log('删除文件:', fileItem.fileCode);
    // await fetch(`/api/file/${fileItem.fileCode}`, { method: 'DELETE' });
  },
};

export const fileFormDataSources: DataSourceFetchers = {};

export const fileFormDefaultValues = {};
