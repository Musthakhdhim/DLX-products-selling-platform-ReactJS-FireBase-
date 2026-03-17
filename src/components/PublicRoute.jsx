import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, useNavigate } from 'react-router-dom'

const PublicRoute = ({ children }) => {

    const { user, loading } = useSelector(state => state.user)

    if (loading) {
        return <h2>Loading...</h2>
    }
    if (user) {
        return <Navigate to="/" replace/>
    }

    return children

}

export default PublicRoute