import React, { useEffect, useState } from 'react'
import { getProductById } from '../services/productService'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../redux/slices/cartSlice'
import "../assets/productdetails.css"
import { toast } from 'react-toastify'

const ProductDetails = () => {

  const [product, setProduct] = useState({})

  const user = useSelector(state => state.user.user)
  const dispatch = useDispatch()

  const { id } = useParams()
  const navigate = useNavigate()

  useEffect(() => {

    const fetchProduct = async () => {
      const product = await getProductById(id)
      setProduct(product)
    }

    fetchProduct()

  }, [id])

  const handleAddToCart = () => {

    if (!user) {
      navigate("/login")
      return
    }

    try {
      dispatch(addToCart(product))
      toast.success(`${product.title} added to the cart!!`)
    }
    catch (err) {
      toast.error(err.message)
    }
  }

  return (

    <div className="product-page">

      <div className="product-container">

        <div className="product-image-section">
          <img src={product.image} alt={product.title} />
        </div>

        <div className="product-info-section">

          <h1 className="product-title">
            {product.title}
          </h1>

          <h2 className="product-price">
            ₹ {product.price}
          </h2>

          {product.quantity > 5 && (
            <p className="in-stock">In Stock</p>
          )}

          {product.quantity <= 5 && product.quantity > 0 && (
            <p className="low-stock">
              Only {product.quantity} left!
            </p>
          )}

          {product.quantity === 0 && (
            <p className="out-stock">
              Out of Stock
            </p>
          )}

          <p className="product-description">
            {product.description}
          </p>

          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>

        </div>

      </div>

    </div>
  )
}

export default ProductDetails