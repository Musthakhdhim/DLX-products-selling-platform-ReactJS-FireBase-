import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../redux/slices/userSlice'
import { logOutUser } from '../services/authService'
import "../assets/navbar.css"

const Navbar = () => {

    const user = useSelector(state => state.user.user)
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const handleSell = () => {
        if (!user) {
            navigate("/login")
        } else {
            navigate("/sell")
        }
    }

    const handleCart = () => {
        if (!user) {
            navigate("/login")
        } else {
            navigate("/cart")
        }
    }

    const handleLogout = async () => {
        await logOutUser()
        dispatch(logout())
        navigate("/login")
    }

    return (
        <nav className="navbar">

            <h2 className="logo" onClick={() => navigate("/")}>
                DLX Store
            </h2>

            <div className="nav-right">

                {user && <span className="welcome">
                            Welcome {user.username}
                        </span>}

                <button onClick={() => navigate("/myproducts")}>
                    My Products
                </button>

                <button onClick={handleCart}>
                    Cart
                </button>

                {user ? (
                    <>

                        <button onClick={handleSell}>
                            Sell
                        </button>

                        <button className="logout" onClick={handleLogout}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => navigate("/login")}>
                            Login
                        </button>

                        <button onClick={handleSell}>
                            Sell
                        </button>
                    </>
                )}

            </div>

        </nav>
    )
}

export default Navbar