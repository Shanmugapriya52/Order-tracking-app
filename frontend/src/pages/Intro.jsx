import { Link } from "react-router-dom"

function Intro() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-10 py-5 bg-white shadow-md">

        <h1 className="text-2xl font-bold text-yellow-600">
          📦 OrderTracker
        </h1>

        <div className="flex gap-4">
          <Link to="/login">
            <button className="px-5 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="px-5 py-2 border-2 border-yellow-500 text-yellow-600 rounded-lg hover:bg-yellow-100">
              Register
            </button>
          </Link>
        </div>

      </nav>


      {/* Hero Section */}
      <div className="grid md:grid-cols-2 items-center px-10 py-16">

        <div>
          <h1 className="text-5xl font-bold text-gray-800 mb-6">
            Smart Order Tracking System
          </h1>

          <p className="text-gray-700 mb-8 text-lg">
            Monitor your orders from planning to dispatch in real time.
            Our system helps customers and businesses track deliveries
            efficiently with live updates.
          </p>

          <Link to="/login">
            <button className="bg-yellow-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-yellow-700">
              Get Started
            </button>
          </Link>
        </div>


        {/* Hero Image */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/679/679720.png"
            alt="order tracking"
            className="w-80"
          />
        </div>

      </div>


      {/* Features Section */}
      <div className="bg-white py-16 px-10">

        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Track Your Orders Easily
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-yellow-100 p-6 rounded-xl text-center shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828817.png"
              className="w-16 mx-auto mb-3"
            />
            <h3 className="font-semibold">Planning</h3>
            <p className="text-sm text-gray-600">
              Orders are scheduled and prepared.
            </p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-xl text-center shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1995/1995450.png"
              className="w-16 mx-auto mb-3"
            />
            <h3 className="font-semibold">Production</h3>
            <p className="text-sm text-gray-600">
              Products are manufactured.
            </p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-xl text-center shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3082/3082031.png"
              className="w-16 mx-auto mb-3"
            />
            <h3 className="font-semibold">Packaging</h3>
            <p className="text-sm text-gray-600">
              Items are packed safely.
            </p>
          </div>

          <div className="bg-yellow-100 p-6 rounded-xl text-center shadow">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1048/1048315.png"
              className="w-16 mx-auto mb-3"
            />
            <h3 className="font-semibold">Dispatch</h3>
            <p className="text-sm text-gray-600">
              Orders are shipped to customers.
            </p>
          </div>

        </div>

      </div>


      {/* Footer */}
      <footer className="text-center py-6 text-white">
        © 2026 Smart Order Tracking System
      </footer>

    </div>
  )
}

export default Intro