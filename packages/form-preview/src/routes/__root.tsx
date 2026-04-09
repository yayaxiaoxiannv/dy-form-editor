import { useState } from 'react'
import { Button, Form, Input, Select, Checkbox, Space } from 'antd'
import { createRootRoute } from '@tanstack/react-router'

interface FormField {
  id: string
  name: string
  type: 'input' | 'select' | 'textarea' | 'checkbox'
  label: string
  required?: boolean
  options?: string[]
}

const defaultFormConfig: FormField[] = [
  { id: '1', name: 'username', type: 'input', label: '用户名', required: true },
  { id: '2', name: 'email', type: 'input', label: '邮箱', required: true },
  { id: '3', name: 'role', type: 'select', label: '角色', options: ['管理员', '编辑', '访客'] },
  { id: '4', name: 'bio', type: 'textarea', label: '个人简介' },
  { id: '5', name: 'agree', type: 'checkbox', label: '同意条款', required: true },
]

function FormPreviewLayout() {
  const [formConfig, setFormConfig] = useState<FormField[]>(defaultFormConfig)
  const [form] = Form.useForm()

  const handleConfigChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    try {
      const parsed = JSON.parse(e.target.value)
      setFormConfig(parsed)
    } catch {
      // Invalid JSON, ignore
    }
  }

  const handleSubmit = (values: Record<string, unknown>) => {
    console.log('Form values:', values)
    alert('表单提交成功！\n' + JSON.stringify(values, null, 2))
  }

  const renderField = (field: FormField) => {
    switch (field.type) {
      case 'input':
        return (
          <Form.Item
            key={field.id}
            label={field.label}
            name={field.name}
            rules={[{ required: field.required, message: `请输入${field.label}` }]}
          >
            <Input placeholder={`请输入${field.label}`} />
          </Form.Item>
        )
      case 'select':
        return (
          <Form.Item
            key={field.id}
            label={field.label}
            name={field.name}
            rules={[{ required: field.required, message: `请选择${field.label}` }]}
          >
            <Select placeholder={`请选择${field.label}`}>
              {field.options?.map((opt, idx) => (
                <Select.Option key={idx} value={opt}>
                  {opt}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        )
      case 'textarea':
        return (
          <Form.Item
            key={field.id}
            label={field.label}
            name={field.name}
            rules={[{ required: field.required, message: `请输入${field.label}` }]}
          >
            <Input.TextArea rows={4} placeholder={`请输入${field.label}`} />
          </Form.Item>
        )
      case 'checkbox':
        return (
          <Form.Item
            key={field.id}
            name={field.name}
            valuePropName="checked"
            rules={[{ required: field.required, message: field.required ? `请${field.label}` : undefined }]}
          >
            <Checkbox>{field.label}</Checkbox>
          </Form.Item>
        )
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 左侧配置区域 */}
      <div className="w-1/3 bg-white shadow-md p-6 overflow-y-auto border-r">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">表单配置 JSON</h2>
        <p className="text-sm text-gray-500 mb-4">
          编辑下方 JSON 可实时更新右侧表单预览
        </p>
        <textarea
          className="w-full h-96 p-4 border border-gray-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          defaultValue={JSON.stringify(defaultFormConfig, null, 2)}
          onChange={handleConfigChange}
        />
        <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
          <h3 className="font-medium text-indigo-900 mb-2">配置说明</h3>
          <ul className="text-sm text-indigo-700 space-y-1">
            <li>• <strong>type</strong>: input | select | textarea | checkbox</li>
            <li>• <strong>label</strong>: 字段标签</li>
            <li>• <strong>required</strong>: 是否必填</li>
            <li>• <strong>options</strong>: 下拉选项（仅 select 类型）</li>
          </ul>
        </div>
      </div>

      {/* 右侧预览区域 */}
      <div className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 pb-4 border-b">
              表单预览
            </h2>
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              className="space-y-4"
            >
              {formConfig.map(renderField)}
              <Form.Item className="mt-6">
                <Space>
                  <Button type="primary" htmlType="submit">
                    提交
                  </Button>
                  <Button htmlType="button" onClick={() => form.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Form>
          </div>

          {/* 字段列表 */}
          <div className="mt-6 bg-white rounded-lg shadow-md p-6">
            <h3 className="font-semibold text-gray-800 mb-4">当前字段列表</h3>
            <div className="grid grid-cols-2 gap-3">
              {formConfig.map((field) => (
                <div
                  key={field.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <span className="font-medium text-gray-700">{field.label}</span>
                    <span className="ml-2 text-xs text-gray-500">({field.type})</span>
                  </div>
                  {field.required && (
                    <span className="text-xs text-red-500">必填</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Route = createRootRoute({
  component: FormPreviewLayout,
})
