import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { signupUser } from "../services/authService";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function Signup() {

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm();

  const password = watch("password");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordFocused, setPasswordFocused] = useState(false);
  const [confirmPasswordFocused, setConfirmPasswordFocused] = useState(false);

  const onSubmit = async (data) => {
    try {

      await signupUser(data.email, data.password, data.username);

      toast.success("Account created successfully!");
      navigate("/");

    } catch (error) {

      toast.error(error.message);

    }
  };

  return (

    <div className="modal-overlay">

      <div className="modal-content">

        <h2>Sign Up</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="auth-form">

          <input
            type="text"
            placeholder="Username"
            {...register("username", {
              required: "Username is required",
              minLength: {
                value: 3,
                message: "Username must be at least 3 characters"
              }
            })}
          />
          {errors.username && <p className="error">{errors.username.message}</p>}


          <input
            type="email"
            placeholder="Email"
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

          {errors.password && <p className="error">{errors.password.message}</p>}

          <div className="password-field">

            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm Password"
              onFocus={() => setConfirmPasswordFocused(true)}
              onBlur={() => setConfirmPasswordFocused(false)}
              {...register("confirmpassword", {
                required: "Confirm password is required",
                validate: (value) =>
                  value === password || "Passwords should match"
              })}
            />

            {confirmPasswordFocused && (
              <span
                className="eye-icon"
                onMouseDown={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            )}

          </div>

          {errors.confirmpassword && (
            <p className="error">{errors.confirmpassword.message}</p>
          )}


          <button type="submit">Sign Up</button>

        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Signup;




















































































// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import { signupUser } from '../services/authService';

// function Signup() {

//   const [username, setUsername] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [confirmpassword, setConfirmpassword] = useState('');
//   const [error, setError] = useState('');

//   const navigate = useNavigate();

//   const validateForm = () => {

//     if (!username.trim()) {
//       toast.error("Username is required");
//       return false;
//     }

//     if (username.length < 3) {
//       toast.error("Username must be at least 3 characters");
//       return false;
//     }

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

//     if (password !== confirmpassword) {
//       toast.error("Passwords should match");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (!validateForm()) return;

//     try {
//       await signupUser(email, password, username);
//       toast.success("Account created successfully!");
//       navigate('/');
//     } catch (error) {
//       toast.error(error.message);
//       setError(error.message);
//     }
//   };

//   return (
//     <div className="modal-overlay">

//       <div className="modal-content">

//         <h2>Sign Up</h2>

//         {error && <div className="error">{error}</div>}

//         <form onSubmit={handleSubmit} className="auth-form">

//           <input
//             type="text"
//             placeholder="Username"
//             value={username}
//             onChange={(e) => setUsername(e.target.value)}
//           />

//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
            
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Confirm Password"
//             value={confirmpassword}
//             onChange={(e) => setConfirmpassword(e.target.value)}
//           />

//           <button type="submit">Sign Up</button>

//         </form>

//         <p>
//           Already have an account? <Link to="/login">Login</Link>
//         </p>

//       </div>

//     </div>
//   );
// }

// export default Signup;