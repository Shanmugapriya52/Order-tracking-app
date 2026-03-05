import { Link } from "react-router-dom"

export default function Sidebar(){

return(

<div className="w-60 h-screen bg-indigo-700 text-white p-6">

<h2 className="text-2xl font-bold mb-10">
Dashboard
</h2>

<nav className="flex flex-col gap-4">

<Link to="/dashboard" className="hover:bg-indigo-600 p-2 rounded">
Home
</Link>

<Link to="/products" className="hover:bg-indigo-600 p-2 rounded">
Products
</Link>

<Link to="/orders" className="hover:bg-indigo-600 p-2 rounded">
Order Tracking
</Link>

</nav>

</div>

)

}