import ProgressBar from "./ProgressBar";

function OrderCard({order}){

return(

<div className="border p-4 rounded shadow mb-4">

<h2 className="font-bold text-lg">
Order #{order.orderNo}
</h2>

<p>Product: {order.product}</p>

<p>Planning: {order.planning}</p>

<p>Packing: {order.packing}</p>

<p>Dispatch: {order.dispatch}</p>

<ProgressBar progress={order.production} />

</div>

)

}

export default OrderCard