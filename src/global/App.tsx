import LoginPage from '@/features/auth/views/login'
import NotFound from '@/global/components/NotFound'
import { privateRoutes, publicRoutes } from '@/global/routers'
import PrivateRoute from '@/global/routers/PrivateRoute'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* private routes */}
        {/* <Route path='/' element={accessToken ? <AppLayout /> : <Navigate to='/auth/login' />}> */}
        <Route>
          {privateRoutes.map((route) => {
            return (
              <Route
                key={route.key}
                path={route.path}
                element={
                  <PrivateRoute>
                    <route.component />
                  </PrivateRoute>
                }
              />
            )
          })}
        </Route>
        {/* public routes */}
        <Route>
          {publicRoutes.map((route) => {
            return <Route key={route.key} path={route.path} element={<route.component />} />
          })}
        </Route>
        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
