import {useState} from 'react'
import {createFileRoute} from '@tanstack/react-router'
import {
    type CustomComponents,
    dateFormDefaultValues,
    dateFormEvents,
    dateFormSchema,
    MobileDynamicForm,
    selectFormDataSources,
    selectFormDefaultValues,
    selectFormEvents,
    selectFormSchema,
    tableFormDataSources,
    tableFormDefaultValues,
    tableFormEvents,
    tableFormSchema, TCustomComponent
} from '@dy-form/components'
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

    // 自定义组件示例
    const CustomTagComponent = ({schema}: { schema: any }) => {
        const {title, datasource, component} = schema || {};
        return (
            <div style={{
                padding: '12px',
                border: '1px dashed #1890ff',
                borderRadius: '4px',
                backgroundColor: '#e6f7ff'
            }}>
                <div style={{fontWeight: 500, marginBottom: '8px'}}>{title} - {component}</div>
                <div style={{fontSize: '12px', color: '#666'}}>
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
            datasource: [{label: 'label', value: 'value'}],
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
        <div className="min-h-screen bg-gray-100 py-8">
            <div className="max-w-md mx-auto px-4">
                {/* 页面标题 */}
                <div className="mb-6 text-center">
                    <h1 className="text-xl font-semibold text-gray-900">
                        移动端表单预览
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Mobile 皮肤
                    </p>
                </div>

                {/* 自定义组件示例卡片 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
                    {/* 卡片头部 */}
                    <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                        <h2 className="text-sm font-medium text-gray-900">
                            自定义组件示例
                        </h2>
                    </div>

                    {/* 卡片内容 - 表单区域 */}
                    <div className="p-0">
                        <MobileDynamicForm
                            schema={customFormSchema}
                            customComponents={customComponents}
                            onSubmit={handleSubmit}
                        />
                    </div>

                    {/* 卡片底部说明 */}
                    <div className="px-6 py-3 border-t border-gray-200 bg-gray-50">
                        <p className="text-xs text-gray-500">
                            说明：第一个组件正常渲染，第二个组件（NotRegistered）未注册，会被静默跳过。
                        </p>
                    </div>
                </div>
            </div>

            {/* 选择类表单卡片 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
                {/* 卡片头部 */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                    <h2 className="text-sm font-medium text-gray-900">
                        选择类表单（Select、Radio、Checkbox）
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

            {/* 日期类表单卡片 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
                {/* 卡片头部 */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                    <h2 className="text-sm font-medium text-gray-900">
                        日期类表单
                    </h2>
                </div>

                {/* 卡片内容 - 表单区域 */}
                <div className="p-0">
                    <MobileDynamicForm
                        schema={dateFormSchema}
                        events={dateFormEvents}
                        defaultValues={dateFormDefaultValues}
                        onSubmit={handleSubmit}
                    />
                </div>
            </div>

            {/* 表格类表单卡片 */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
                {/* 卡片头部 */}
                <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                    <h2 className="text-sm font-medium text-gray-900">
                        表格类表单（卡片布局）
                    </h2>
                </div>

                {/* 卡片内容 - 表单区域 */}
                <div className="p-0">
                    <MobileDynamicForm
                        schema={tableFormSchema}
                        events={tableFormEvents}
                        defaultValues={tableFormDefaultValues}
                        dataSources={tableFormDataSources}
                        onSubmit={handleSubmit}
                    />
                </div>
            </div>

            {/* 提交结果展示 */}
            {submitResult && (
                <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                    <h2 className="text-sm font-medium mb-2">提交结果</h2>
                    <pre className="text-xs bg-gray-50 p-3 rounded-md overflow-auto max-h-48">
              {JSON.stringify(submitResult, null, 2)}
            </pre>
                </div>
            )}
        </div>
    )
}
