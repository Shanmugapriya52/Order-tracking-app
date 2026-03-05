import { useParams, useNavigate, Link } from "react-router-dom";
import { useState } from "react";

// Dummy product list (replace with backend fetch later)
const dummyProducts = [
  { id: 1, company: "Dell", name: "Laptop", price: "₹60000" },
  { id: 2, company: "Apple", name: "Smartphone", price: "₹80000" },
  { id: 3, company: "Samsung", name: "Tablet", price: "₹25000" },
];

function PlaceOrderPage() {
  const { productId } = useParams();
  const navigate = useNavigate();
  const product = dummyProducts.find((p) => p.id === parseInt(productId));

  const [quantity, setQuantity] = useState(1);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  if (!product) return <p className="p-6">Product not found</p>;

  const confirmOrder = () => {
    if (!name || !contact || !address) {
      alert("Please fill all fields!");
      return;
    }
    alert(
      `Order Confirmed!\nProduct: ${product.name}\nCompany: ${product.company}\nQuantity: ${quantity}\nName: ${name}\nContact: ${contact}\nAddress: ${address}\nPayment: ${paymentMethod}`
    );
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-3xl p-10">
        <h1 className="text-4xl font-bold text-yellow-600 mb-6 text-center">
          Place Your Order
        </h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Product Details */}
          <div className="bg-yellow-50 p-6 rounded-xl shadow-inner space-y-4">
            <h2 className="text-2xl font-bold">{product.name}</h2>
            <p className="text-gray-700 font-semibold">Company: {product.company}</p>
            <p className="text-yellow-600 font-bold text-xl">Price: {product.price}</p>

            <div className="mt-4">
              <label className="block mb-2 font-semibold">Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          {/* Customer Details */}
          <div className="bg-white p-6 rounded-xl shadow-inner space-y-4">
            <h2 className="text-2xl font-bold mb-4">Your Details</h2>

            <div>
              <label className="block mb-2 font-semibold">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Contact Number</label>
              <input
                type="text"
                placeholder="+91 9876543210"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Delivery Address</label>
              <textarea
                placeholder="Enter full address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold">Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-yellow-400"
              >
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Credit/Debit Card</option>
                <option>Net Banking</option>
              </select>
            </div>
          </div>
        </div>

        {/* Confirm Button */}
        <div className="mt-8 text-center">
          <button
            onClick={confirmOrder}
            className="bg-yellow-500 text-white font-bold px-12 py-4 rounded-xl text-lg hover:bg-yellow-600 transition duration-300"
          >
            Confirm Order
          </button>
        </div>

        {/* Navigation Links */}
        <div className="mt-6 text-center">
          <Link
            to="/dashboard"
            className="text-yellow-600 font-semibold hover:underline mr-4"
          >
            Back to User Dashboard
          </Link>
          <Link
            to="/company-dashboard"
            className="text-yellow-600 font-semibold hover:underline"
          >
            Go to Company Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PlaceOrderPage;