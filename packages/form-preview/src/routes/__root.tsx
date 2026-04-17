import { Outlet, createRootRoute } from '@tanstack/react-router'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/es/locale/zh_CN'

/**
 * 根路由布局
 * 使用 Outlet 插槽渲染子路由内容
 */
export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  return (
    <ConfigProvider locale={zhCN}>
      <div className="min-h-screen bg-gray-50">
        {/* 主内容区域 - Outlet 插槽 */}
        <main>
          <Outlet />
        </main>
      </div>
    </ConfigProvider>
  )
}
