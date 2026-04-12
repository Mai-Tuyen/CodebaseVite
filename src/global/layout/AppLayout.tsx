import {
  AppstoreOutlined,
  FolderOpenOutlined,
  HomeOutlined,
  LogoutOutlined,
  PlusOutlined,
  TagsOutlined
} from '@ant-design/icons'
import { Button, Layout, Menu, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import './AppLayout.scss'
import Header from './Header'
const { Sider, Content } = Layout

const menuItems = [
  { key: '/', icon: <HomeOutlined />, label: 'Home' },
  { key: '/example', icon: <AppstoreOutlined />, label: 'Example' },
  { key: '/category', icon: <TagsOutlined />, label: 'Category' }
]

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const expandedSiderWidth = 250
  const collapsedSiderWidth = 80
  const currentSiderWidth = collapsed ? collapsedSiderWidth : expandedSiderWidth

  const selectedMenuKey = useMemo(() => {
    if (pathname.startsWith('/example')) return '/example'
    if (pathname.startsWith('/category')) return '/category'
    return '/'
  }, [pathname])

  return (
    <Layout className='layout-layout' style={{ minHeight: '100vh', background: '#f2f4f7' }}>
      <Sider
        collapsible
        trigger={null}
        collapsed={collapsed}
        width={expandedSiderWidth}
        collapsedWidth={collapsedSiderWidth}
        className='layout-sider'
        style={{
          background: '#f3f3f3',
          borderRight: '1px solid #f0f0f0',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          height: '100vh'
        }}
      >
        <div className='layout-brand'>
          <div className='layout-brand-icon'>
            <FolderOpenOutlined />
          </div>
          {!collapsed && (
            <div>
              <Typography.Text className='layout-brand-title'>Welcome</Typography.Text>
              <Typography.Text className='layout-brand-subtitle'>Admin-Dashboard</Typography.Text>
            </div>
          )}
        </div>

        <Menu
          className='layout-menu'
          mode='inline'
          selectedKeys={[selectedMenuKey]}
          items={menuItems}
          style={{ background: 'transparent', borderInlineEnd: 'none' }}
          onClick={({ key }) => navigate(key)}
        />

        <div className='layout-sider-footer'>
          <Button type='primary' icon={<PlusOutlined />} block>
            {collapsed ? null : 'Add New Project'}
          </Button>
          <Button type='text' icon={<LogoutOutlined />} block className='layout-logout-btn'>
            {collapsed ? null : 'Logout'}
          </Button>
        </div>
      </Sider>

      <Layout
        style={{
          background: '#f2f4f7',
          marginLeft: currentSiderWidth,
          transition: 'margin-left 0.2s ease'
        }}
      >
        <Content style={{ margin: 12, marginTop: 84 }}>
          <Header collapsed={collapsed} setCollapsed={setCollapsed} siderWidth={currentSiderWidth} />
          <div
            className='layout-content'
            style={{
              minHeight: 'calc(100vh - 96px)',
              padding: 24,
              borderRadius: 12,
              background: '#ffffff',
              border: '1px solid #e8e8e8'
            }}
          >
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
