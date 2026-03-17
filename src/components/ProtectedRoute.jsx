import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

const ProtectedRoute = ({children}) => {

  const {user,loading} = useSelector(state => state.user)

  if(loading){
    return <h2>Loading...</h2>
  }

  if(!user){
    return <Navigate to="/login"/>
  }

  return children
}

export default ProtectedRoute