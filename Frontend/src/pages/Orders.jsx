import { useEffect, useState } from "react";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/orders")
      .then((response) => response.json())
      .then((data) => {
        setOrders(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-10 text-xl">
        Loading Orders...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-4xl font-bold mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <div className="border rounded-xl p-6 shadow text-center">
          <h2 className="text-2xl font-semibold">
            No Orders Found
          </h2>
        </div>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-xl p-6 shadow mb-6"
          >

            <div className="mb-4">
              <h2 className="text-xl font-bold">
                Customer : {order.customerName}
              </h2>

              <p>{order.customerEmail}</p>

              <p>{order.address}</p>

              <p className="font-semibold mt-2">
                Status :
                <span className="text-green-600 ml-2">
                  {order.paymentStatus}
                </span>
              </p>

              <p>
                Order Date :
                {" "}
                {order.orderDate}
              </p>
            </div>

            <hr className="my-4" />

            {order.products.map((product) => (
              <div
                key={product.productId}
                className="flex items-center gap-4 mb-4"
              >

                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-24 h-24 object-cover rounded"
                />

                <div>

                  <h3 className="text-lg font-semibold">
                    {product.title}
                  </h3>

                  <p>
                    Quantity : {product.quantity}
                  </p>

                  <p>
                    Price : ${product.price}
                  </p>

                </div>

              </div>
            ))}

            <hr />

            <h2 className="text-xl font-bold mt-4">
              Total : ${order.total}
            </h2>

          </div>
        ))
      )}
    </div>
  );
};

export default Orders;