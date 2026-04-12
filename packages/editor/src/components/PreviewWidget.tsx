import { useMemo, useState } from 'react';
import { createForm } from '@formily/core';
import { FormProvider, createSchemaField } from '@formily/react';
import {
  FormLayout,
  FormItem,
  Input,
  Select,
  Password,
  NumberPicker,
  Radio,
  Checkbox,
  Cascader,
  DatePicker,
  TimePicker,
  Space,
} from '@formily/antd';
import { Radio as AntdRadio } from 'antd';
import { DesktopOutlined, MobileOutlined } from '@ant-design/icons';
import { BusinessInput } from '../materials/BusinessInput';
import { BusinessSelect } from '../materials/BusinessSelect';
import { BusinessRadio } from '../materials/BusinessRadio';
import { BusinessCheckbox } from '../materials/BusinessCheckbox';
import { BusinessDate } from '../materials/BusinessDate';
import { BusinessDateRange } from '../materials/BusinessDateRange';
import { BusinessTable } from '../materials/BusinessTable';
import { FormBlock } from '../materials/FormBlock';
import { BusinessNumberInput } from '../materials/BusinessNumberInput';
import { BusinessTextArea } from '../materials/BusinessTextArea';
import { BusinessSwitch } from '../materials/BusinessSwitch';
import { BusinessFileUpload } from '../materials/BusinessFileUpload';
import { BusinessTime } from '../materials/BusinessTime';
import { BusinessCustom } from '../materials/BusinessCustom';

// 建立 Schema 标识符与真实 React 组件的映射字典
const SchemaField = createSchemaField({
  components: {
    FormLayout,
    FormItem,
    Input,
    Select,
    Password,
    NumberPicker,
    Radio,
    Checkbox,
    Cascader,
    DatePicker,
    TimePicker,
    Space,
    BusinessInput,
    BusinessSelect,
    BusinessRadio,
    BusinessCheckbox,
    BusinessDate,
    BusinessDateRange,
    BusinessTable,
    FormBlock,
    BusinessNumberInput,
    BusinessTextArea,
    BusinessSwitch,
    BusinessFileUpload,
    BusinessTime,
    BusinessCustom,
  },
});

export const PreviewWidget = ({ schema, form: formConfig }: {
  schema: Record<string, unknown>
  form?: Record<string, unknown>
}) => {
  // 实例化表单核心领域模型。每次传入新的 schema 时重新创建，确保状态隔离。
  const form = useMemo(() => createForm(formConfig), [formConfig]);
  
  // 视口模式切换
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');
  const previewWidth = previewMode === 'mobile' ? 375 : '100%';

  return (
    <div>
      {/* 视口切换按钮 */}
      <div style={{ marginBottom: 16, textAlign: 'right' }}>
        <AntdRadio.Group
          value={previewMode}
          onChange={(e) => setPreviewMode(e.target.value)}
          size="small"
        >
          <AntdRadio.Button value="desktop">
            <DesktopOutlined /> PC 端
          </AntdRadio.Button>
          <AntdRadio.Button value="mobile">
            <MobileOutlined /> 移动端
          </AntdRadio.Button>
        </AntdRadio.Group>
      </div>
      
      {/* 预览容器，根据模式调整宽度 */}
      <div style={{
        width: previewWidth,
        margin: '0 auto',
        transition: 'width 0.3s ease',
      }}>
        {/* FormProvider 将底层表单模型注入 React 上下文 */}
        <FormProvider form={form}>
          {/* SchemaField 负责递归解析 schema 并从 components 字典中提取对应的 UI 组件进行挂载 */}
          <SchemaField schema={schema} />
        </FormProvider>
      </div>
    </div>
  );
};
