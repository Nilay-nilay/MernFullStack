import useDataContext from "../customHooks/useDataContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    cartTotal,
  } = useDataContext();
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">
        Your Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <h2 className="text-2xl">
          Your cart is empty.
        </h2>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Cart Items */}
          <div className="lg:col-span-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-6 border rounded-lg p-4 mb-4 shadow"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-32 h-32 object-cover rounded"
                />

                <div className="flex-1">
                  <h2 className="text-xl font-semibold">
                    {item.title}
                  </h2>

                  <p className="text-lg font-bold mt-2">
                    ${item.price}
                  </p>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="w-8 h-8 rounded bg-gray-200"
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="w-8 h-8 rounded bg-gray-200"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="border rounded-xl shadow-lg p-6 h-fit">
            <h2 className="text-2xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between mt-2">
              <span>Discount</span>
              <span className="text-green-600">-$10</span>
            </div>

            <div className="flex justify-between mt-2">
              <span>Shipping</span>
              <span>FREE</span>
            </div>

            <div className="flex justify-between mt-2">
              <span>Tax</span>
              <span>${(cartTotal * 0.05).toFixed(2)}</span>
            </div>

            <hr className="my-5" />

            <div className="flex justify-between text-xl font-bold">
              <span>Total</span>
              <span>
                ${(cartTotal - 10 + cartTotal * 0.05).toFixed(2)}
              </span>
            </div>
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-4">
                Payment Method
              </h3>

              <div className="space-y-3">

                <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="cod"
                    checked={paymentMethod === "cod"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💵 Cash on Delivery</span>
                </label>

                <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="upi"
                    checked={paymentMethod === "upi"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>📱 UPI (PhonePe / Google Pay / Paytm)</span>
                </label>

                <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="card"
                    checked={paymentMethod === "card"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>💳 Credit / Debit Card</span>
                </label>

                <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    value="netbanking"
                    checked={paymentMethod === "netbanking"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <span>🏦 Net Banking</span>
                </label>

              </div>

              {/* Card Details */}
              {paymentMethod === "card" && (
                <div className="mt-5 space-y-3">
                  <input
                    type="text"
                    placeholder="Card Number"
                    className="w-full border rounded-lg p-2"
                  />

                  <input
                    type="text"
                    placeholder="Card Holder Name"
                    className="w-full border rounded-lg p-2"
                  />

                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="border rounded-lg p-2"
                    />

                    <input
                      type="password"
                      placeholder="CVV"
                      className="border rounded-lg p-2"
                    />
                  </div>
                </div>
              )}

              {/* UPI Details */}
              {paymentMethod === "upi" && (
                <div className="mt-5">
                  <input
                    type="text"
                    placeholder="Enter UPI ID"
                    className="w-full border rounded-lg p-2"
                  />
                </div>
              )}
              <button
                onClick={() => navigate("/home/checkout")}
                className="w-full mt-6 bg-green-600 text-white py-3 rounded-lg"
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;