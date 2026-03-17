import { useEffect, useState } from "react"
import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { getUserProducts, deleteProduct } from "../services/productService"
import "../assets/myproduct.css"

const MyProducts = () => {

    const user = useSelector(state => state.user.user)
    const [products, setProducts] = useState([])

    const navigate = useNavigate()

    useEffect(() => {

        const fetchProducts = async () => {
            const data = await getUserProducts(user.uid)
            setProducts(data)
        }

        if (user) {
            fetchProducts()
        }

    }, [user])


    const handleDelete = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this product?")
        if (!confirmDelete) return

        await deleteProduct(id)

        setProducts(products.filter(product => product.id !== id))
    }


    const handleEdit = (id) => {
        navigate(`/edit-product/${id}`)
    }


    return (

        <div className="myproducts-container">

            <h2 className="page-title">My Products</h2>

            <div className="products-grid">

                {products.map(product => (

                    <div key={product.id} className="product-card">

                        <img
                            src={product.image}
                            alt={product.title}
                            className="product-image"
                        />

                        <h3 className="product-title">{product.title}</h3>

                        <p className="product-price">₹ {product.price}</p>

                        <div className="product-buttons">

                            <button
                                className="edit-btn"
                                onClick={() => handleEdit(product.id)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(product.id)}
                            >
                                Delete
                            </button>

                            <span>{product.status}</span>

                        </div>

                    </div>

                ))}

            </div>

        </div>

    )
}

export default MyProducts