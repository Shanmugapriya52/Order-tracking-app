import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="bg-gray-900 text-white p-4 flex justify-between">

      <h1 className="font-bold text-xl">
        Order Tracking System
      </h1>

      <div className="flex gap-6">

        <Link to="/products">Products</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/dashboard">Dashboard</Link>

      </div>

    </div>
  );
}

export default Navbar;