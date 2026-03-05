import { Link, useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()

    // later you connect backend login here

    navigate("/dashboard") // navigate to dashboard
  }

  return (

    <div className="flex items-center justify-center min-h-screen">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-6">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <button
            type="submit"
            className="w-full bg-yellow-500 text-white p-3 rounded-lg hover:bg-yellow-600"
          >
            Login
          </button>

        </form>

        <p className="text-center mt-4 text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-yellow-600 font-semibold">
            Register
          </Link>
        </p>

      </div>

    </div>
  )
}

export default Login