import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import {
    DynamicForm,
    textFormSchema,
    textFormEvents,
    textFormDefaultValues,
    selectFormSchema,
    selectFormEvents,
    selectFormDefaultValues,
    selectFormDataSources,
    dateFormSchema,
    dateFormEvents,
    dateFormDefaultValues,
    tableFormSchema,
    tableFormEvents,
    tableFormDefaultValues,
    tableFormDataSources,
    type SlotComponents,
    type TSlotComponent
} from '@dy-form/components'
import 'antd/dist/antd.css'
import '@dy-form/components/src/styles/desktop.less'

export const Route = createFileRoute('/preview/')({
  component: PreviewPage,
})

function PreviewPage() {
  const [formValues, setFormValues] = useState<Record<string, unknown> | null>(null)

  const handleChange = (data: Record<string, unknown>) => {
    console.log('[Preview] 表单变更:', data)
    setFormValues(data)
  }

  // 插槽组件示例
  const SlotTagComponent = ({ value, onChange }: { value?: any; onChange?: (val: any) => void }) => {
    return (
      <div style={{ padding: '12px', border: '1px dashed #1890ff', borderRadius: '4px', backgroundColor: '#e6f7ff', cursor: 'pointer' }}
        onClick={() => onChange?.(!value)}
      >
        <div style={{ fontWeight: 500, marginBottom: '8px' }}>开关标签组件</div>
        <div style={{ fontSize: '12px', color: '#666' }}>
          当前值：{value ? '已开启' : '已关闭'}（点击切换）
        </div>
      </div>
    );
  };

  const slotComponents: SlotComponents = {
    'SlotTag': SlotTagComponent,
  };

  // 插槽组件 schema 示例
  const slotFormSchema = [
    {
      type: 'slot' as const,
      name: 'slot_tag_1',
      title: '插槽组件示例',
      component: 'SlotTag',
      span: 24,
      layout: 'vertical',
    } as TSlotComponent,
    {
      type: 'slot' as const,
      name: 'slot_tag_2',
      title: '未注册的插槽（应跳过）',
      component: 'NotRegistered',
      span: 24,
      layout: 'vertical',
    } as TSlotComponent,
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        动态表单预览
      </h1>

      {/* 插槽组件示例区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          插槽组件示例
        </h2>
        <DynamicForm
          schema={slotFormSchema}
          slotComponents={slotComponents}
          onChange={handleChange}
        />
        <p className="text-sm text-gray-500 mt-2">
          说明：第一个组件正常渲染，第二个组件（NotRegistered）未注册，会被静默跳过。
        </p>
      </div>

      {/* 分隔线 */}
      <hr className="my-8 border-gray-300" />
        <DynamicForm
          schema={textFormSchema}
          events={textFormEvents}
          defaultValues={textFormDefaultValues}
          onChange={handleChange}
        />
      {/* 分隔线 */}
      <hr className="my-8 border-gray-300" />

      {/* 选择类表单区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          选择类表单
        </h2>
        <DynamicForm
          schema={selectFormSchema}
          events={selectFormEvents}
          defaultValues={selectFormDefaultValues}
          dataSources={selectFormDataSources}
          onChange={handleChange}
        />
      </div>

      {/* 分隔线 */}
      <hr className="my-8 border-gray-300" />

      {/* 日期类表单区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          日期类表单
        </h2>
        <DynamicForm
          schema={dateFormSchema}
          events={dateFormEvents}
          defaultValues={dateFormDefaultValues}
          onChange={handleChange}
        />
      </div>

      {/* 分隔线 */}
      <hr className="my-8 border-gray-300" />

      {/* 表格类表单区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          表格类表单
        </h2>
        <DynamicForm
          schema={tableFormSchema}
          events={tableFormEvents}
          defaultValues={tableFormDefaultValues}
          dataSources={tableFormDataSources}
          onChange={handleChange}
        />
      </div>

      {/* 表单值实时展示 */}
      {formValues && (
        <div className="mt-8 p-4 bg-gray-50 rounded border">
          <h2 className="font-semibold mb-2">表单当前值</h2>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(formValues, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
