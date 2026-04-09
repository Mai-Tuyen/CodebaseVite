import { Layout, Space, Button, Breadcrumb, Dropdown, Avatar, Divider } from 'antd'
import {
  BellOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  SettingOutlined,
  InfoCircleOutlined,
  LogoutOutlined,
  UserOutlined
} from '@ant-design/icons'
import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'
const userMenuItems = [
  { key: 'profile', label: 'My Profile', icon: <UserOutlined /> },
  { key: 'logout', label: 'Logout', icon: <LogoutOutlined /> }
]
const pageTitleMap: Record<string, string> = {
  '/': 'Home',
  '/example': 'Example',
  '/category': 'Category'
}
export default function Header({
  collapsed,
  setCollapsed,
  siderWidth
}: {
  collapsed: boolean
  setCollapsed: (collapsed: boolean) => void
  siderWidth: number
}) {
  const { pathname } = useLocation()
  const breadcrumbItems = useMemo(() => {
    const pathSegments = pathname.split('/').filter(Boolean)
    const items = [{ title: 'Home' }]

    if (pathSegments.length === 0) {
      return items
    }

    return [
      ...items,
      ...pathSegments.map((segment) => {
        const path = `/${segment}`
        return { title: pageTitleMap[path] ?? segment }
      })
    ]
  }, [pathname])
  const { Header } = Layout
  return (
    <Header
      className='layout-header'
      style={{
        position: 'fixed',
        top: 12,
        left: siderWidth + 12,
        right: 12,
        zIndex: 99,
        paddingInline: 16,
        height: 60,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#ffffff',
        border: '1px solid #f0f0f0',
        borderRadius: 12,
        justifyContent: 'space-between'
      }}
    >
      <Space size={16} align='center'>
        <Button
          type='text'
          className='layout-collapse-btn'
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={() => setCollapsed(!collapsed)}
        />
        <Breadcrumb items={breadcrumbItems} />
      </Space>

      <Space size={16}>
        <Button type='text' icon={<BellOutlined />} />
        <Button type='text' icon={<SettingOutlined />} />
        <Button type='text' icon={<InfoCircleOutlined />} />
        <Divider type='vertical' style={{ marginInline: 0 }} />
        <Dropdown menu={{ items: userMenuItems }} trigger={['click']}>
          <div className='flex cursor-pointer items-center gap-2'>
            <Avatar icon={<UserOutlined />} size={20} />
            <span className='text-gray-500'>Adrian Carter</span>
          </div>
        </Dropdown>
      </Space>
    </Header>
  )
}
