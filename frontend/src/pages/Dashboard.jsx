import { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("products");
  const [search, setSearch] = useState("");

  const [products] = useState([
    { id: 1, company: "Dell", name: "Laptop", price: "₹60000" },
    { id: 2, company: "Apple", name: "Smartphone", price: "₹80000" },
    { id: 3, company: "Samsung", name: "Tablet", price: "₹25000" },
  ]);

  const [orders] = useState([
    {
      id: "ORD001",
      productName: "Laptop",
      status: { planning: "In Progress", production: 40, packing: "Pending", dispatch: "Pending" },
    },
    {
      id: "ORD002",
      productName: "Smartphone",
      status: { planning: "Done", production: 100, packing: "Done", dispatch: "Pending" },
    },
  ]);

  const [reviews] = useState([
    { user: "Priya", comment: "Great product!" },
    { user: "Arun", comment: "Delivery was fast." },
  ]);

  const goToPlaceOrder = (product) => {
    navigate(`/place-order/${product.id}`);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <div className="w-64 bg-yellow-500 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">User Dashboard</h1>
        <ul className="space-y-4">
          <li
            className={`cursor-pointer hover:text-gray-200 ${activePage === "products" ? "font-bold underline" : ""}`}
            onClick={() => setActivePage("products")}
          >
            Products
          </li>
          <li
            className={`cursor-pointer hover:text-gray-200 ${activePage === "orders" ? "font-bold underline" : ""}`}
            onClick={() => setActivePage("orders")}
          >
            Order Tracking
          </li>
          <li
            className={`cursor-pointer hover:text-gray-200 ${activePage === "delivered" ? "font-bold underline" : ""}`}
            onClick={() => setActivePage("delivered")}
          >
            Delivered Orders
          </li>
          <li
            className={`cursor-pointer hover:text-gray-200 ${activePage === "reviews" ? "font-bold underline" : ""}`}
            onClick={() => setActivePage("reviews")}
          >
            Reviews
          </li>
          <li
            className="cursor-pointer hover:text-gray-200 mt-6 font-semibold"
            onClick={() => navigate("/company-register")}
          >
            Become a Seller
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 bg-gray-100 overflow-auto">
        {/* Products */}
        {activePage === "products" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Products</h2>
            <input
              type="text"
              placeholder="Search by product or company..."
              className="w-full p-3 border rounded-lg mb-6 focus:ring-2 focus:ring-yellow-400"
              onChange={(e) => setSearch(e.target.value)}
            />
            <div className="grid md:grid-cols-3 gap-6">
              {filteredProducts.map((p) => (
                <div key={p.id} className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition duration-300">
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="text-gray-500 mt-1">{p.company}</p>
                  <p className="text-yellow-600 font-bold mt-2">{p.price}</p>
                  <button
                    onClick={() => goToPlaceOrder(p)}
                    className="mt-4 w-full bg-yellow-500 text-white p-2 rounded-lg hover:bg-yellow-600"
                  >
                    Place Order
                  </button>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <p className="col-span-3 text-center text-gray-500 mt-10">No products found.</p>
              )}
            </div>
          </div>
        )}

        {/* Orders */}
        {activePage === "orders" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Order Tracking</h2>
            <div className="space-y-6">
              {orders.map((o) => (
                <div key={o.id} className="bg-white p-6 rounded-xl shadow space-y-4">
                  <p className="font-semibold text-lg">{o.productName}</p>
                  <p className="text-gray-500 text-sm">Order ID: {o.id}</p>
                  {/* Planning */}
                  <div>
                    <p className="font-semibold text-sm">Planning</p>
                    <p className={`text-sm ${o.status.planning === "Done" ? "text-green-600" : o.status.planning === "In Progress" ? "text-yellow-600" : "text-gray-500"}`}>
                      {o.status.planning}
                    </p>
                  </div>
                  {/* Production */}
                  <div>
                    <p className="font-semibold text-sm">Production</p>
                    <div className="w-full bg-gray-300 h-4 rounded">
                      <div className="bg-yellow-500 h-4 rounded" style={{ width: `${o.status.production}%` }}></div>
                    </div>
                    <p className="text-sm mt-1">{o.status.production}% Complete</p>
                  </div>
                  {/* Packing */}
                  <div>
                    <p className="font-semibold text-sm">Packing</p>
                    <p className={`text-sm ${o.status.packing === "Done" ? "text-green-600" : "text-gray-500"}`}>{o.status.packing}</p>
                  </div>
                  {/* Dispatch */}
                  <div>
                    <p className="font-semibold text-sm">Dispatch</p>
                    <p className={`text-sm ${o.status.dispatch === "Done" ? "text-green-600" : "text-gray-500"}`}>{o.status.dispatch}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Delivered Orders */}
        {activePage === "delivered" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Delivered Orders</h2>
            <div className="space-y-4">
              {orders.filter((o) => o.status.dispatch === "Done").map((o) => (
                <div key={o.id} className="bg-white p-4 rounded-lg shadow">
                  <p className="font-semibold">{o.productName}</p>
                  <p className="text-gray-500 text-sm">Order ID: {o.id}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews */}
        {activePage === "reviews" && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Reviews</h2>
            <div className="space-y-4">
              {reviews.map((r, i) => (
                <div key={i} className="bg-white p-4 rounded-lg shadow">
                  <p className="font-semibold">{r.user}</p>
                  <p className="text-gray-600">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default UserDashboard;