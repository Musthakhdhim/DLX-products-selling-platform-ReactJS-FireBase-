import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setProducts } from "../redux/slices/productSlice"
import { getProducts } from "../services/productService"
import ProductCard from "../components/ProductCard"
import "../assets/dashboard.css"
import { ProductStatus } from "../entities/ProductStatus"

const Dashboard = () => {

  const dispatch = useDispatch()

  const products = useSelector(state => state.product.products)
  const user = useSelector(state => state.user.user)


  console.log(user);
  

  const [search, setSearch] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")

  useEffect(() => {

    const fetchProducts = async () => {
      const data = await getProducts()
      dispatch(setProducts(data))
    }

    fetchProducts()

  }, [dispatch])

  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 500) 

    return () => clearTimeout(timer)

  }, [search])

  const filteredProducts = products
    .filter(product => product.userId !== user?.uid)
    .filter(product=>product.status!==ProductStatus.PURCHASED)
    .filter(product =>
      product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    )

  return (
    <div className="dashboard">

      <h2 className="dashboard-title">Products</h2>

      <input
        type="text"
        placeholder="Search products..."
        className="search-bar"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="product-grid">

        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}

      </div>

    </div>
  )
}

export default Dashboard