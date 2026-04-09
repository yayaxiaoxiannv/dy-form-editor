import { useState } from 'react'
import { createRootRoute } from '@tanstack/react-router'

interface ComponentItem {
  id: string
  name: string
  type: 'input' | 'select' | 'textarea' | 'checkbox'
}

const availableComponents: ComponentItem[] = [
  { id: '1', name: '输入框', type: 'input' },
  { id: '2', name: '下拉选择', type: 'select' },
  { id: '3', name: '文本域', type: 'textarea' },
  { id: '4', name: '复选框', type: 'checkbox' },
]

function EditorLayout() {
  const [canvasComponents, setCanvasComponents] = useState<ComponentItem[]>([])
  const [draggedComponent, setDraggedComponent] = useState<ComponentItem | null>(null)

  const handleDragStart = (component: ComponentItem) => {
    setDraggedComponent(component)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = () => {
    if (draggedComponent) {
      setCanvasComponents([...canvasComponents, { ...draggedComponent, id: Date.now().toString() }])
      setDraggedComponent(null)
    }
  }

  const handleRemoveComponent = (id: string) => {
    setCanvasComponents(canvasComponents.filter((c) => c.id !== id))
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* 左侧组件面板 */}
      <div className="w-64 bg-white shadow-md p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">组件库</h2>
        <div className="space-y-2">
          {availableComponents.map((component) => (
            <div
              key={component.id}
              draggable
              onDragStart={() => handleDragStart(component)}
              className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg cursor-move hover:from-indigo-600 hover:to-purple-700 transition-all shadow-sm"
            >
              {component.name}
            </div>
          ))}
        </div>
      </div>

      {/* 中间画布区域 */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="bg-white rounded-lg shadow-md min-h-[calc(100vh-3rem)] p-6"
        >
          <h2 className="text-lg font-semibold text-gray-800 mb-4">画布</h2>
          {canvasComponents.length === 0 ? (
            <div className="border-2 border-dashed border-gray-300 rounded-lg h-64 flex items-center justify-center">
              <p className="text-gray-400">拖拽组件到此处</p>
            </div>
          ) : (
            <div className="space-y-4">
              {canvasComponents.map((component) => (
                <div
                  key={component.id}
                  className="relative p-4 border border-gray-200 rounded-lg hover:border-indigo-500 transition-colors group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{component.name}</span>
                    <button
                      onClick={() => handleRemoveComponent(component.id)}
                      className="opacity-0 group-hover:opacity-100 px-2 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-all"
                    >
                      删除
                    </button>
                  </div>
                  <div className="mt-2 text-sm text-gray-500">类型：{component.type}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 右侧属性面板 */}
      <div className="w-72 bg-white shadow-md p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">属性配置</h2>
        {canvasComponents.length === 0 ? (
          <p className="text-gray-400 text-sm">选择画布中的组件进行配置</p>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-gray-600">
              <p>已添加 {canvasComponents.length} 个组件</p>
            </div>
            <div className="border-t pt-4">
              <h3 className="font-medium text-gray-700 mb-2">组件列表</h3>
              <ul className="space-y-1">
                {canvasComponents.map((component) => (
                  <li key={component.id} className="text-sm text-gray-600 flex items-center">
                    <span className="w-2 h-2 bg-indigo-500 rounded-full mr-2"></span>
                    {component.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export const Route = createRootRoute({
  component: EditorLayout,
})
