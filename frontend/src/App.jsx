import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import LoginUser from './pages/users/LoginUser'
import DashboardUser from './pages/users/DashboardUser'
import FormOrder from './pages/users/FormOrder'
import OrdersUser from './pages/users/OrdersUser'
import LoginAdmin from './pages/admins/LoginAdmin'
import DashboardAdmin from './pages/admins/DashboardAdmin'
import ProductsAdmin from './pages/admins/ProductsAdmin'
import FormProductsAdmin from './pages/admins/FormProductsAdmin'
import EditProductsAdmin from './pages/admins/EditProductsAdmin'
import OrdersAdmin from './pages/admins/OrdersAdmin'

function App() {
   

  return (
    <>
      <Routes>
        <Route path='/' element={<LoginUser />} />
        <Route path='/dashboard' element={<DashboardUser />} />
        <Route path='/form-order/:id' element={<FormOrder />} />
        <Route path='/orders' element={<OrdersUser />} />

        <Route path='/admin' element={<LoginAdmin />}></Route>
        <Route path='/admin/dashboard' element={<DashboardAdmin />}></Route>
        <Route path='/admin/products' element={<ProductsAdmin />}></Route>
        <Route path='/admin/products/create' element={<FormProductsAdmin />}></Route>
        <Route path='/admin/products/edit/:id' element={<EditProductsAdmin />}></Route>
        <Route path='/admin/orders' element={<OrdersAdmin />}></Route>
      </Routes>
    </>
  )
}

export default App
