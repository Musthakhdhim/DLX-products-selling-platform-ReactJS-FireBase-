import { createSlice } from "@reduxjs/toolkit"
import { ProductStatus } from "../../entities/ProductStatus"

const productSlice = createSlice({
  name: "product",

  initialState: {
    products: []
  },

  reducers: {

    setProducts: (state, action) => {
      state.products = action.payload
    },


    updateProductStatus(state, action) {

      const cartItems = action.payload

      state.products = state.products.map(product => {

        const purchased = cartItems.find(
          item => item.id === product.id
        )

        if (purchased) {

          const remainingQuantity =
            product.quantity - purchased.quantity

          return {
            ...product,
            quantity: remainingQuantity,
            status:
              remainingQuantity <= 0
                ? ProductStatus.PURCHASED
                : ProductStatus.AVAILABLE
          }
        }

        return product
      })
    }

  }

})

export const { setProducts, updateProductStatus } = productSlice.actions

export default productSlice.reducer