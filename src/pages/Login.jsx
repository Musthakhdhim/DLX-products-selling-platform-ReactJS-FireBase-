import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { loginUser } from "../services/authService";
import { setUser } from "../redux/slices/userSlice";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [showPassword, setShowPassword] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = async (data) => {

    try {

      const res = await loginUser(data.email, data.password);

      dispatch(setUser(res.user));
      navigate("/");

    } catch (err) {

      toast.error(err.message);

    }

  };

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <h2>Login</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <input
            type="email"
            placeholder="Email"
            autoFocus
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter valid email"
              }
            })}
          />

          {errors.email && <p className="error">{errors.email.message}</p>}

      

          <div className="password-field">

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters"
                }
              })}
            />

            {passwordFocused && (
              <span
                className="eye-icon"
                onMouseDown={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            )}

          </div>

          {errors.password && (
            <p className="error">{errors.password.message}</p>
          )}

          <button type="submit">Login</button>

        </form>

        <p>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;

































// import React, { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch } from 'react-redux';
// import { toast } from 'react-toastify';
// import { loginUser } from '../services/authService';
// import { setUser } from '../redux/slices/userSlice';

// function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();
//   const dispatch = useDispatch();

//   const validateForm = () => {
//     if (!email.trim()) {
//       toast.error("Email is required");
//       return false;
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       toast.error("Enter valid email");
//       return false;
//     }

//     if (!password) {
//       toast.error("Password is required");
//       return false;
//     }

//     if (password.length < 6) {
//       toast.error("Password must be at least 6 characters");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     try {
//       const res = await loginUser(email, password);
//       dispatch(setUser(res.user));
//       navigate("/");
//     } catch (err) {
//       toast.error(err.message);
//     }
//   };

//   return (
//     <div className="modal-overlay">
//       <div className="modal-content">
//         <h2>Login</h2>
//         <form onSubmit={handleSubmit} className="auth-form">
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             autoFocus
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <button type="submit">Login</button>
//         </form>
//         <p>
//           Don't have an account? <Link to="/signup">Sign up</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;