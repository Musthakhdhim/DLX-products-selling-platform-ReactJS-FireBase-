import { useState } from "react"
import { addProduct } from "../services/productService"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import "../assets/sellproduct.css"
import { ProductStatus } from "../entities/ProductStatus"
import { useForm } from "react-hook-form"
import Swal from "sweetalert2"


const SellProduct = () => {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const [title, setTitle] = useState("")
  const [price, setPrice] = useState("")
  const [imageFile, setImageFile] = useState(null)
  const [description, setDescription] = useState("")

  const navigate = useNavigate()
  const user = useSelector(state => state.user.user)
  console.log("sell product", user);


  const onSubmit = async (data) => {
    try {

      const product = {
        title: data.title,
        price: Number(data.price),
        quantity: Number(data.quantity),
        description: data.description,
        userId: user.uid,
        sellerName: user.username,
        status: ProductStatus.AVAILABLE
      }

      await addProduct(product, data.image[0])

      await Swal.fire({
        title: "Success!",
        text: "Product added successfully 🎉",
        icon: "success",
        confirmButtonText: "OK"
      })

      navigate("/")

    } catch (err) {
      console.error(err)

      Swal.fire({
        title: "Error!",
        text: "Failed to add product",
        icon: "error"
      })
    }
  }
  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <button
          className="close-btn"
          onClick={() => navigate("/")}
        >
          ✕
        </button>

        <h2>Sell Product</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <input
            type="text"
            placeholder="Product Title"
            {...register("title", {
              required: "Title is required",
              minLength: {
                value: 3,
                message: "Title must be at least 3 characters"
              }
            })}
          />
          {errors.title && <p className="error">{errors.title.message}</p>}


          <input
            type="number"
            placeholder="Price"
            {...register("price", {
              required: "Price is required",
              min: {
                value: 1,
                message: "Price must be greater than 0"
              }
            })}
          />
          {errors.price && <p className="error">{errors.price.message}</p>}

          <input
            type="number"
            placeholder="Quantity Available"
            {...register("quantity", {
              required: "Quantity is required",
              min: {
                value: 1,
                message: "Quantity must be at least 1"
              }
            })}
          />

          {errors.quantity && (
            <p className="error">{errors.quantity.message}</p>
          )}
          <input
            type="file"
            {...register("image", {
              required: "Product image is required"
            })}
          />
          {errors.image && <p className="error">{errors.image.message}</p>}


          <textarea
            placeholder="Description"
            rows="4"
            {...register("description", {
              required: "Description is required",
              minLength: {
                value: 10,
                message: "Description must be at least 10 characters"
              }
            })}
          />
          {errors.description && (
            <p className="error">{errors.description.message}</p>
          )}

          <button type="submit">
            Add Product
          </button>

        </form>
      </div>

    </div>

  )
}

export default SellProduct