import { Link } from "react-router-dom";

const PaymentCancel = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-red-50">

      <div className="bg-white shadow-xl rounded-xl p-10 text-center max-w-md">

        <div className="text-7xl mb-4">❌</div>

        <h1 className="text-4xl font-bold text-red-600">
          Payment Cancelled
        </h1>

        <p className="mt-4 text-gray-600">
          Your payment was not completed.
        </p>

        <Link
          to="/home/cart"
          className="block mt-8 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg"
        >
          Return to Cart
        </Link>

      </div>

    </div>
  );
};

export default PaymentCancel;