import { useState } from "react";

function CompanyDashboard() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", company: "Dell", price: 60000 },
    { id: 2, name: "Smartphone", company: "Apple", price: 80000 },
  ]);

  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      productName: "Laptop",
      customer: "Priya",
      status: { planning: "In Progress", production: 20, packing: "Pending", dispatch: "Pending" },
    },
    {
      id: "ORD002",
      productName: "Smartphone",
      customer: "Arun",
      status: { planning: "Done", production: 100, packing: "Done", dispatch: "Pending" },
    },
  ]);

  const [newProduct, setNewProduct] = useState({ name: "", price: "" });

  const addProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      alert("Fill product name and price");
      return;
    }
    const id = products.length + 1;
    setProducts([...products, { ...newProduct, id, company: "Your Company" }]);
    setNewProduct({ name: "", price: "" });
  };

  const updateOrderStatus = (orderId, field, value) => {
    setOrders(
      orders.map((o) =>
        o.id === orderId ? { ...o, status: { ...o.status, [field]: value } } : o
      )
    );
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-yellow-500 text-white p-6">
        <h1 className="text-2xl font-bold mb-8">Company Dashboard</h1>
        <ul className="space-y-4">
          <li className="font-semibold cursor-pointer hover:text-gray-200">Products</li>
          <li className="font-semibold cursor-pointer hover:text-gray-200">Orders</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        {/* Add Product */}
        <div className="mb-10">
          <h2 className="text-3xl font-bold mb-4">Add Product</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="p-3 border rounded-lg w-full"
            />
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
              className="p-3 border rounded-lg w-full"
            />
            <button
              onClick={addProduct}
              className="bg-yellow-500 text-white p-3 rounded-lg hover:bg-yellow-600"
            >
              Add Product
            </button>
          </div>

          {/* Display Products */}
          <div className="mt-6 grid md:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-xl shadow">
                <h3 className="text-xl font-bold">{p.name}</h3>
                <p className="text-gray-500">Company: {p.company}</p>
                <p className="text-yellow-600 font-semibold">₹{p.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Orders Section */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Orders</h2>
          <div className="space-y-6">
            {orders.map((o) => (
              <div key={o.id} className="bg-white p-6 rounded-xl shadow space-y-3">
                <p className="font-semibold text-lg">{o.productName}</p>
                <p className="text-gray-500">Customer: {o.customer}</p>
                <p className="text-gray-500">Order ID: {o.id}</p>

                {/* Status Controls */}
                <div className="grid md:grid-cols-4 gap-4 mt-2">
                  {/* Planning */}
                  <div>
                    <p className="font-semibold text-sm">Planning</p>
                    <select
                      value={o.status.planning}
                      onChange={(e) => updateOrderStatus(o.id, "planning", e.target.value)}
                      className="p-2 border rounded-lg w-full"
                    >
                      <option>Not Started</option>
                      <option>In Progress</option>
                      <option>Done</option>
                    </select>
                  </div>

                  {/* Production */}
                  <div>
                    <p className="font-semibold text-sm">Production %</p>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      value={o.status.production}
                      onChange={(e) =>
                        updateOrderStatus(o.id, "production", parseInt(e.target.value))
                      }
                      className="p-2 border rounded-lg w-full"
                    />
                  </div>

                  {/* Packing */}
                  <div>
                    <p className="font-semibold text-sm">Packing</p>
                    <select
                      value={o.status.packing}
                      onChange={(e) => updateOrderStatus(o.id, "packing", e.target.value)}
                      className="p-2 border rounded-lg w-full"
                    >
                      <option>Pending</option>
                      <option>Done</option>
                    </select>
                  </div>

                  {/* Dispatch */}
                  <div>
                    <p className="font-semibold text-sm">Dispatch</p>
                    <select
                      value={o.status.dispatch}
                      onChange={(e) => updateOrderStatus(o.id, "dispatch", e.target.value)}
                      className="p-2 border rounded-lg w-full"
                    >
                      <option>Pending</option>
                      <option>Done</option>
                    </select>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyDashboard;