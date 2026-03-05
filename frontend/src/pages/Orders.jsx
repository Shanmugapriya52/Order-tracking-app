import Sidebar from "../components/Sidebar"

export default function Orders(){

return(

<div className="flex">

<Sidebar/>

<div className="p-10 flex-1">

<h1 className="text-3xl font-bold mb-8">
Order Tracking
</h1>

<div className="flex gap-6">

<div className="bg-yellow-200 px-6 py-3 rounded-full">
Planning
</div>

<div className="bg-blue-200 px-6 py-3 rounded-full">
Production
</div>

<div className="bg-purple-200 px-6 py-3 rounded-full">
Package
</div>

<div className="bg-green-200 px-6 py-3 rounded-full">
Dispatch
</div>

</div>

</div>

</div>

)

}