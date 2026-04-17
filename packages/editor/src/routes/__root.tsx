import { createRootRoute, Outlet } from '@tanstack/react-router'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/es/locale/zh_CN'

export const Route = createRootRoute({
  component: () => (
    <ConfigProvider locale={zhCN}>
      <Outlet />
    </ConfigProvider>
  ),
})
