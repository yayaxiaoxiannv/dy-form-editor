import {useState} from 'react'
import {createFileRoute} from '@tanstack/react-router'
import {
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
    tableFormSchema,
    type SlotComponents,
    type TSlotComponent
} from '@dy-form/components'
import 'antd/dist/antd.css'
import '@dy-form/components/src/styles/mobile.less'

export const Route = createFileRoute('/mobile/')({
    component: MobilePreviewPage,
})

function MobilePreviewPage() {
    const [formValues, setFormValues] = useState<Record<string, unknown> | null>(null)

    const handleChange = (data: Record<string, unknown>) => {
        console.log('[Mobile Preview] 表单变更:', data)
        setFormValues(data)
    }

    // 插槽组件示例
    const SlotTagComponent = ({value, onChange}: { value?: any; onChange?: (val: any) => void }) => {
        return (
            <div style={{
                padding: '12px',
                border: '1px dashed #1890ff',
                borderRadius: '4px',
                backgroundColor: '#e6f7ff',
                cursor: 'pointer'
            }} onClick={() => onChange?.(!value)}>
                <div style={{fontWeight: 500, marginBottom: '8px'}}>开关标签组件</div>
                <div style={{fontSize: '12px', color: '#666'}}>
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

                {/* 插槽组件示例卡片 */}
                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden mb-6">
                    {/* 卡片头部 */}
                    <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                        <h2 className="text-sm font-medium text-gray-900">
                            插槽组件示例
                        </h2>
                    </div>

                    {/* 卡片内容 - 表单区域 */}
                    <div className="p-0">
                        <MobileDynamicForm
                            schema={slotFormSchema}
                            slotComponents={slotComponents}
                            onChange={handleChange}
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
                        onChange={handleChange}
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
                        onChange={handleChange}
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
                        onChange={handleChange}
                    />
                </div>
            </div>

            {/* 表单值实时展示 */}
            {formValues && (
                <div className="bg-white rounded-lg border border-gray-200 p-4 shadow-sm">
                    <h2 className="text-sm font-medium mb-2">表单当前值</h2>
                    <pre className="text-xs bg-gray-50 p-3 rounded-md overflow-auto max-h-48">
              {JSON.stringify(formValues, null, 2)}
            </pre>
                </div>
            )}
        </div>
    )
}
