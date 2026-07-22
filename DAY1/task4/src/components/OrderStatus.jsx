let orderStatus="Error";
let message;
if(orderStatus==="Loading"){
    message="loading...";
}
else if(orderStatus==="Error")
    message="Something went wrong";
else{
    message="Successfully loaded";
}

function  OrderStatus(){
    return(
        <>
        <h1>Order Status</h1>
        <p>{message}</p>
        </>
    );
}
export default OrderStatus;