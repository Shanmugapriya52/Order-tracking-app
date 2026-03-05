import { Link } from "react-router-dom"

function Register() {

  return (

    <div className="flex items-center justify-center min-h-screen">

      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">

        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-6">
          Register
        </h2>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            placeholder="Mobile Number"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="text"
            placeholder="Country"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
          />

          <button className="w-full bg-yellow-500 text-white p-3 rounded-lg hover:bg-yellow-600">
            Register
          </button>

        </form>

        <p className="text-center mt-4 text-gray-600">

          Already have an account?{" "}

          <Link to="/" className="text-yellow-600 font-semibold">
            Login
          </Link>

        </p>

      </div>

    </div>

  )
}

export default Register