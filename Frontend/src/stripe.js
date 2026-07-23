import { loadStripe } from "@stripe/stripe-js";

const stripePromise = loadStripe(
    "pk_test_51SfNeLE1YfULyNwp5sBoWcFuS1XCg7sIB8qqnnJGs4zS395gfyKunltSWdOoQGPJKFRi7Ee44R3xXOPbgjwot5G2006uIrFtcq"
);

export default stripePromise;