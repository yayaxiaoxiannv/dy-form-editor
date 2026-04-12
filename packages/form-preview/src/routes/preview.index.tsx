import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { DynamicForm, textFormSchema, textFormEvents, textFormDefaultValues, selectFormSchema, selectFormEvents, selectFormDefaultValues, selectFormDataSources, dateFormSchema, dateFormEvents, dateFormDefaultValues, tableFormSchema, tableFormEvents, tableFormDefaultValues, tableFormDataSources } from '@dy-form/components'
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

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        动态表单预览
      </h1>

      {/* 文本类表单区域 */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold text-gray-700 mb-4">
          文本类表单
        </h2>
        <DynamicForm
          schema={textFormSchema}
          events={textFormEvents}
          defaultValues={textFormDefaultValues}
          onSubmit={handleSubmit}
        />
      </div>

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
