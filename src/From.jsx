import { useForm } from "react-hook-form"

function RegisterForm() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm()

  const onSubmit = (data) => {
    console.log(data)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <input
        {...register("email", { required: "Email is required" })}
        placeholder="Email"
      />

      {errors.email && <p>{errors.email.message}</p>}

      <input
        type="password"
        {...register("password", {
          required: "Password is required",
          minLength: {
            value: 6,
            message: "Minimum 6 characters"
          },
          pattern:{
            
          }
        })}
      />

      {errors.password && <p>{errors.password.message}</p>}

      <button type="submit">Register</button>

    </form>
  )
}

export default RegisterForm