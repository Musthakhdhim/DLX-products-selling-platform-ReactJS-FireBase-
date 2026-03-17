import React, { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import AppRoutes from './routes/AppRoutes'
import { observeAuthState } from './services/authService'
import { useDispatch, useSelector } from 'react-redux'
import { setUser } from './redux/slices/userSlice'

import { getCart, saveCart } from './services/cartService'
import { setCart } from './redux/slices/cartSlice'
import { ToastContainer } from 'react-toastify'
import From from './From'

const App = () => {

  const dispatch = useDispatch()

  const user = useSelector(state => state.user.user)
  const cartItems = useSelector(state => state.cart.cartItems)

  const isCartLoaded = useRef(false)

  useEffect(() => {

    const unsubscribe = observeAuthState((user) => {

      if (user) {
        dispatch(setUser(user))
      } else {
        dispatch(setUser(null))
      }

    })

    return () => unsubscribe()

  }, [dispatch])




  useEffect(() => {

    const fetchCart = async () => {

      if (user) {

        const items = await getCart(user.uid)

        dispatch(setCart(items))

        isCartLoaded.current = true
      }

    }

    fetchCart()

  }, [user, dispatch])



  useEffect(() => {

    if (!user) return
    if (!isCartLoaded.current) return

    saveCart(user.uid, cartItems)

  }, [cartItems, user])


  return (
    <div>
      {/* <From/> */}
      <Navbar />
      <AppRoutes />

      <ToastContainer position="top-right" autoClose={5000} />
    </div>
  )
}

export default App