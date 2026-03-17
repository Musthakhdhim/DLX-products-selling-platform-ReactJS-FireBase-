import {configureStore} from '@reduxjs/toolkit'
import userReducer from '../redux/slices/userSlice'
import cartReducer from '../redux/slices/cartSlice'
import productReducer from './slices/productSlice'

const store=configureStore({
    reducer:{
        user:userReducer,
        cart:cartReducer,
        product:productReducer
    }
})

export default store 