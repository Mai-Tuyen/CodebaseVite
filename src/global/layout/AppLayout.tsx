import { Outlet } from 'react-router-dom'

export default function Applayout() {
  return (
    <>
      <div>Applayout</div>
      <Outlet />
      <div>Footer</div>
    </>
  )
}
