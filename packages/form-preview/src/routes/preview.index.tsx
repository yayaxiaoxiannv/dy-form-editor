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
    type CustomComponents,
    type TCustomComponent
} from '@dy-form/components'
import 'antd/dist/antd.css'
import '@dy-form/components/src/styles/desktop.less'

export const Route = createFileRoute('/preview/')({
  component: PreviewPage,
})

function PreviewPage() {
  const [submitResult, setSubmitResult] = useState<Record<string, unknown> | null>(null)

  const handleSubmit = (data: Record<string, unknown>) => {
    console.log('[Preview] 表单提交:', data)
    setSubmitResult(data)
    alert('表单提交成功！\n\n' + JSON.stringify(data, null, 2))
  }

  // 自定义组件示例
  const CustomTagComponent = ({ schema }: { schema: any }) => {
    const { title, datasource, component } = schema || {};
    return (
      <div style={{ padding: '12px', border: '1px dashed #1890ff', borderRadius: '4px', backgroundColor: '#e6f7ff' }}>
        <div style={{ fontWeight: 500, marginBottom: '8px' }}>{title} - {component}</div>
        <div style={{ fontSize: '12px', color: '#666' }}>
          {datasource ? JSON.stringify(datasource) : '无静态数据'}
        </div>
      </div>
    );
  };

  const customComponents: CustomComponents = {
    'CustomTag': CustomTagComponent,
  };

  // 自定义组件 schema 示例
  const customFormSchema = [
    {
      type: 'custom' as const,
      name: 'custom_tag_1',
      title: '自定义标签组件',
      component: 'CustomTag',
      span: 24,
      layout: 'vertical',
      datasource: [{ label: 'label', value: 'value2' }],
    } as TCustomComponent,
    {
      type: 'custom' as const,
      name: 'custom_tag_2',
      title: '未注册的组件（应跳过）',
      component: 'NotRegistered',
      span: 24,
      layout: 'vertical',
    } as TCustomComponent,
  ];

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        动态表单预览
      </h1>

      {/* 自定义组件示例区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          自定义组件示例
        </h2>
        <DynamicForm
          schema={customFormSchema}
          customComponents={customComponents}
          onSubmit={handleSubmit}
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
          onSubmit={handleSubmit}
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
          onSubmit={handleSubmit}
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
          onSubmit={handleSubmit}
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
          onSubmit={handleSubmit}
        />
      </div>

      {/* 提交结果展示 */}
      {submitResult && (
        <div className="mt-8 p-4 bg-gray-50 rounded border">
          <h2 className="font-semibold mb-2">提交结果</h2>
          <pre className="text-sm overflow-auto">
            {JSON.stringify(submitResult, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}
