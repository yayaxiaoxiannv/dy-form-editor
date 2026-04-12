import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: IndexPage,
})

function IndexPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        表单预览中心
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Desktop 表单预览卡片 */}
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Desktop 桌面端
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            Ant Design V4 原生风格，适合 PC 端和大屏幕使用
          </p>
          <Link
            to="/preview"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition text-sm"
          >
            前往预览 →
          </Link>
        </div>

        {/* Mobile 表单预览卡片 */}
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            Mobile 移动端
          </h3>
          <p className="text-gray-600 mb-4 text-sm">
            卡片式布局，圆角阴影，适合小屏幕和移动设备
          </p>
          <Link
            to="/mobile"
            className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition text-sm"
          >
            前往预览 →
          </Link>
        </div>
      </div>

      {/* 说明信息 */}
      <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h4 className="font-medium text-gray-800 mb-2">说明</h4>
        <ul className="text-sm text-gray-600 space-y-1">
          <li>• 两套皮肤使用相同的组件库（Ant Design V4）</li>
          <li>• 通过 CSS 作用域隔离样式（.desktop_dy_form / .mobile_dy_form）</li>
          <li>• 支持在同一页面同时展示两种皮肤效果</li>
        </ul>
      </div>
    </div>
  )
}
