import React from 'react'
import { Route, Routes } from 'react-router-dom'
import ProductDetails from '../pages/ProductDetails'
import Dashboard from '../pages/Dashboard'
import Login from '../pages/Login'
import SellProduct from '../pages/SellProduct'
import Cart from '../pages/Cart'
import ProtectedRoute from '../components/ProtectedRoute'
import Signup from '../pages/Signup'
import PublicRoute from '../components/PublicRoute'
import MyProducts from '../pages/MyProducts'
import EditProduct from '../pages/EditProduct'

const AppRoutes = () => {
    return (
        <>
            <Routes>

                <Route path="/" element={<Dashboard />} />

                <Route path="/product/:id" element={<ProductDetails />} />

                <Route path="/login" element={
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                } />
                <Route path='/signup' element={
                    <PublicRoute>
                        <Signup />
                    </PublicRoute>
                } />

                <Route
                    path="/myproducts"
                    element={
                        <ProtectedRoute>
                            <MyProducts />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/edit-product/:id"
                    element={
                        <ProtectedRoute>
                            <EditProduct />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/sell"
                    element={
                        <ProtectedRoute>
                            <SellProduct />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </>
    )
}

export default AppRoutes

