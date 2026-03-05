import { Link, useNavigate } from "react-router-dom";

function CompanyRegister() {
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    navigate("/company-login"); // Navigate to company login
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-yellow-500">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-yellow-600 mb-6">Company Register</h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Company Name"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400 outline-none"
          />
          <button
            type="submit"
            className="w-full bg-yellow-500 text-white font-semibold p-3 rounded-lg hover:bg-yellow-600 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <Link to="/company-login" className="text-yellow-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default CompanyRegister;