import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MobileDynamicForm, selectFormSchema, selectFormEvents, selectFormDefaultValues, selectFormDataSources } from '@dy-form/components'
import 'antd/dist/antd.css'
import '@dy-form/components/src/styles/mobile.less'

export const Route = createFileRoute('/mobile/')({
  component: MobilePreviewPage,
})

function MobilePreviewPage() {
  const [submitResult, setSubmitResult] = useState<Record<string, unknown> | null>(null)

  const handleSubmit = (data: Record<string, unknown>) => {
    console.log('[Mobile Preview] 表单提交:', data)
    setSubmitResult(data)
    alert('表单提交成功！\n\n' + JSON.stringify(data, null, 2))
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-md mx-auto px-4">
        {/* 页面标题 */}
        <div className="mb-6 text-center">
          <h1 className="text-xl font-semibold text-gray-900">
            移动端表单预览
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Mobile 皮肤 - 选项类表单
          </p>
        </div>

        {/* shadcn/ui 风格卡片 */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* 卡片头部 */}
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
            <h2 className="text-sm font-medium text-gray-900">
              选项类表单（Select、Radio、Checkbox）
            </h2>
          </div>

          {/* 卡片内容 - 表单区域 */}
          <div className="p-0">
            <MobileDynamicForm
              schema={selectFormSchema}
              events={selectFormEvents}
              defaultValues={selectFormDefaultValues}
              dataSources={selectFormDataSources}
              onSubmit={handleSubmit}
            />
          </div>
        </div>

        {/* 提交结果展示 */}
        {submitResult && (
          <div className="mt-6 bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
            <h2 className="text-sm font-medium mb-2">提交结果</h2>
            <pre className="text-xs bg-gray-50 p-3 rounded-md overflow-auto max-h-48">
              {JSON.stringify(submitResult, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  )
}
