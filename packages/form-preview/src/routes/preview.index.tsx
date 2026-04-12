import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { DynamicForm, selectFormSchema, selectFormEvents, selectFormDefaultValues, selectFormDataSources } from '@dy-form/components'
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
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        选项类表单预览
      </h1>

      {/* 表单区域 */}
      <DynamicForm
        schema={selectFormSchema}
        events={selectFormEvents}
        defaultValues={selectFormDefaultValues}
        dataSources={selectFormDataSources}
        onSubmit={handleSubmit}
      />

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
