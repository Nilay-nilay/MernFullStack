// import { Link } from "react-router-dom";

// const PaymentSuccess = () => {
//   return (
//     <div className="min-h-screen flex justify-center items-center bg-green-50">
//       <div className="bg-white shadow-xl rounded-xl p-10 text-center max-w-md">

//         <div className="text-7xl mb-4">✅</div>

//         <h1 className="text-4xl font-bold text-green-600">
//           Payment Successful
//         </h1>

//         <p className="mt-4 text-gray-600">
//           Thank you for shopping with us.
//         </p>

//         <p className="mt-2 text-gray-600">
//           Your order has been placed successfully.
//         </p>

//         <Link
//           to="/home/orders"
//           className="block mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg"
//         >
//           View My Orders
//         </Link>

//         <Link
//           to="/home"
//           className="block mt-4 border border-green-600 text-green-600 py-3 rounded-lg hover:bg-green-100"
//         >
//           Continue Shopping
//         </Link>

//       </div>
//     </div>
//   );
// };

// export default PaymentSuccess;

import { Link } from "react-router-dom";
import { useEffect } from "react";

const PaymentSuccess = () => {

  useEffect(() => {

    const saveOrder = async () => {

      const order = JSON.parse(localStorage.getItem("pendingOrder"));

      if (!order) return;

      order.paymentStatus = "PAID";

      try {

        const response = await fetch("http://localhost:8080/orders", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(order),
        });

        if (response.ok) {
          console.log("Order saved successfully");
          localStorage.removeItem("pendingOrder");
        } else {
          console.log("Failed to save order");
        }

      } catch (error) {
        console.error(error);
      }

    };

    saveOrder();

  }, []);

  return (
    <div className="min-h-screen flex justify-center items-center bg-green-50">
      <div className="bg-white shadow-xl rounded-xl p-10 text-center max-w-md">

        <div className="text-7xl mb-4">✅</div>

        <h1 className="text-4xl font-bold text-green-600">
          Payment Successful
        </h1>

        <p className="mt-4 text-gray-600">
          Thank you for shopping with us.
        </p>

        <p className="mt-2 text-gray-600">
          Your order has been placed successfully.
        </p>

        <Link
          to="/home/orders"
          className="block mt-8 bg-green-600 text-white py-3 rounded-lg"
        >
          View My Orders
        </Link>

        <Link
          to="/home"
          className="block mt-4 border border-green-600 text-green-600 py-3 rounded-lg"
        >
          Continue Shopping
        </Link>

      </div>
    </div>
  );
};

export default PaymentSuccess;