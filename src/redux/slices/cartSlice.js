import { createSlice } from "@reduxjs/toolkit";
import { ProductStatus } from "../../entities/ProductStatus";


const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: []
    },
    reducers: {
        setCart(state, action) {
            state.cartItems = action.payload
        },

        addToCart(state, action) {

            const existingItem = state.cartItems.find(
                (item) => item.id === action.payload.id
            )

            const availableStock = action.payload.availableQuantity || action.payload.quantity

            if (existingItem) {

                if (existingItem.quantity >= availableStock) {
                    return
                }

                existingItem.quantity += 1

            } else {

                if (availableStock <= 0) return

                state.cartItems.push({
                    ...action.payload,
                    availableQuantity: action.payload.quantity,
                    quantity: 1
                })
            }
        },

        removeFromCart(state, action) {
            state.cartItems = state.cartItems.filter((item) => item.id !== action.payload)
        },
        clearCart(state, action) {
            state.cartItems = []
        },
        removeOneFromCart(state, action) {

            const existingItem = state.cartItems.find(
                item => item.id === action.payload
            )

            if (!existingItem) return

            if (existingItem.quantity > 1) {
                existingItem.quantity -= 1
            } else {
                state.cartItems = state.cartItems.filter(
                    item => item.id !== action.payload
                )
            }

        },

    }
})

export const { addToCart, removeFromCart, clearCart, removeOneFromCart, setCart, } = cartSlice.actions
export default cartSlice.reducer