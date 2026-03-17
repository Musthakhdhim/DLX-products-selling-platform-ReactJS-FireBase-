import { useSelector, useDispatch } from "react-redux"
import { removeFromCart, addToCart, removeOneFromCart, clearCart, } from "../redux/slices/cartSlice"
import { useNavigate } from "react-router-dom"
import "../assets/cart.css"
import { toast } from 'react-toastify';
import { updateProductStatus } from "../redux/slices/productSlice";
import { markProductPurchased, updateProductQuantity } from "../services/productService"
import Swal from "sweetalert2"

const Cart = () => {

  const cartItems = useSelector(state => state.cart.cartItems)
  const product = useSelector(state => state.product.products)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  const handleCheckout = async () => {

    if (cartItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Cart is empty",
        text: "Please add items before checkout"
      })
      return
    }

    const result = await Swal.fire({
      title: "Confirm Payment",
      text: `Pay ₹${totalPrice}?`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, Pay",
      cancelButtonText: "Cancel"
    })

    if (!result.isConfirmed) return

    try {

      for (const item of cartItems) {
        await updateProductQuantity(item.id, item.quantity)
      }

      dispatch(updateProductStatus(cartItems))

      await Swal.fire({
        title: "Payment Successful 🎉",
        text: "Your order has been placed",
        icon: "success",
        timer: 1500,
        showConfirmButton: false
      })

      dispatch(clearCart())

      navigate("/")

    } catch (err) {

      console.error(err)

      Swal.fire({
        title: "Payment Failed",
        text: "Something went wrong",
        icon: "error"
      })
    }
  }
  return (
    <div className="cart-container">

      <h2 className="cart-title">Shopping Cart</h2>

      {cartItems.map(item => (

        <div key={item.id} className="cart-card">

          <img className="cart-image" src={item.image} alt={item.title} />

          <div className="cart-details">

            <h3>{item.title}</h3>

            <p>Price: ₹ {item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <p className="item-total">
              Total: ₹ {item.price * item.quantity}
            </p>

            <div className="cart-buttons">

              <button
                onClick={() => {

                  if (item.quantity >= item.availableQuantity) {
                    toast.error("No more stock available")
                    return
                  }

                  dispatch(addToCart(item))
                }}
                className="btn"
              >
                +
              </button>

              <button
                onClick={() => dispatch(removeOneFromCart(item.id))}
                className="btn"
              >
                -
              </button>

              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="remove-btn"
              >
                Remove
              </button>

            </div>

          </div>

        </div>

      ))}



      {cartItems.length > 0 ? (
        <div>
          <h3 className="cart-total">
            Total Cart Price: ₹ {totalPrice}
          </h3>
          <button className="checkout-btn" onClick={handleCheckout}>
            Proceed to Checkout
          </button>
        </div>
      ) : (
        <h3>Cart is empty, add item to your cart</h3>
      )}

    </div>
  )
}

export default Cart