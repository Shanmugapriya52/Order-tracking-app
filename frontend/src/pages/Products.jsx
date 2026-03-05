import Sidebar from "../components/Sidebar"

export default function Products(){

return(

<div className="flex">

<Sidebar/>

<div className="p-10 flex-1">

<h1 className="text-3xl font-bold mb-6">
Products
</h1>

<div className="grid grid-cols-3 gap-6">

<div className="bg-white p-6 rounded-xl shadow">
Product A
</div>

<div className="bg-white p-6 rounded-xl shadow">
Product B
</div>

<div className="bg-white p-6 rounded-xl shadow">
Product C
</div>

</div>

</div>

</div>

)

}