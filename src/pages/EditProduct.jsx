import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { getProductById, updateProduct } from "../services/productService"
import { useSelector } from "react-redux"
import "../assets/editproduct.css"
import { toast } from 'react-toastify';

const EditProduct = () => {

  const { id } = useParams()
  const navigate = useNavigate()

  const user = useSelector(state => state.user.user)

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [description, setDescription] = useState("")
  const [image, setImage] = useState("")

  useEffect(() => {

    const fetchProduct = async () => {

      const product = await getProductById(id)

      if (product.userId !== user.uid) {
        toast.error("You are not allowed to edit this product")
        navigate("/")
        return
      }

      setTitle(product.title)
      setPrice(product.price)
      setDescription(product.description)
      setImage(product.image)

    }

    fetchProduct()

  }, [id, user, navigate])


  const handleUpdate = async (e) => {

    e.preventDefault()

    try {

      const updatedProduct = {
        title,
        price: Number(price),
        description
      }

      await updateProduct(id, updatedProduct)

      toast.success("Product updated successfully")

      navigate("/myproducts")

    } catch (error) {

      console.error(error)
      toast.error("Error updating product")

    }

  }


  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <h2>Edit Product</h2>

        <form onSubmit={handleUpdate} className="auth-form">

          <input
            type="text"
            placeholder="Product Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="4"
          />

          <div className="image-preview">
            <img src={image} alt="product" />
          </div>

          <button type="submit">
            Update Product
          </button>

        </form>

      </div>

    </div>

  )
}

export default EditProduct