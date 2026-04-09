import NotFound from '@/global/components/error/NotFound'
import ErrorBoundaryProvider from '@/global/providers/ErrorBoundary'
import TanstackQueryProvider from '@/global/providers/TanstackQueryProvider'
import { privateRoutes, publicRoutes } from '@/global/routers'
import PrivateRoute from '@/global/routers/PrivateRoute'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AppLayout from '@/global/layout/AppLayout'
import AntdProvider from '@/global/providers/AntdProvider'
function App() {
  // const user = getLocalStorage<User>('user')
  return (
    <BrowserRouter>
      <ErrorBoundaryProvider>
        <TanstackQueryProvider>
          <AntdProvider>
            <Routes>
              {/* private routes */}
              {/* <Route path='/' element={user.id ? <AppLayout /> : <Navigate to='/auth/login' />}> */}
              <Route path='/' element={<AppLayout />}>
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
          </AntdProvider>
        </TanstackQueryProvider>
      </ErrorBoundaryProvider>
    </BrowserRouter>
  )
}

export default App
