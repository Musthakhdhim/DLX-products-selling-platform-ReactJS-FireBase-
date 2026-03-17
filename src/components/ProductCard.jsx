import { useNavigate } from "react-router-dom"
import "../assets/productcard.css"

const ProductCard = ({ product }) => {

  const navigate = useNavigate()

  console.log("hello",product.sellerName);

  return (
    <div
      className="product-card"
      onClick={() => navigate(`/product/${product.id}`)}
    >

      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>

      <div className="product-details">

        <h6 className="product-title">
          {product.sellerName}
        </h6>
        <p className="product-title">
          {product.title}
        </p>
        <h3 className="product-price">
          ₹ {product.price}
        </h3>



      </div>

    </div>
  )
}

export default ProductCard