import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useState } from "react";

const StripePayment = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    if (!stripe || !elements) {
      alert("Stripe is not ready yet.");
      return;
    }

    setLoading(true);

    // Validate PaymentElement before confirming payment
    const { error: submitError } = await elements.submit();

    if (submitError) {
      alert(submitError.message);
      setLoading(false);
      return;
    }

    // Confirm Payment
    // localStorage.setItem("cart", JSON.stringify(cart));
    // localStorage.setItem("cartTotal", JSON.stringify(cartTotal));
    const { error } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "http://localhost:5173/home/payment-success",
      },
    });

    if (error) {
      alert(error.message);
      setLoading(false);
    }
  };

  return (
    <div className="mt-5">
      <PaymentElement />

      <button
        onClick={handlePayment}
        disabled={!stripe || loading}
        className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold"
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>
    </div>
  );
};

export default StripePayment;