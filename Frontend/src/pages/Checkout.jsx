// import { useState } from "react";
// import useDataContext from "../customHooks/useDataContext";

// const Checkout = () => {
//     const { cart, cartTotal } = useDataContext();

//     const [formData, setFormData] = useState({
//         name: "",
//         email: "",
//         phone: "",
//         address: "",
//         city: "",
//         state: "",
//         pincode: "",
//     });

//     const [paymentMethod, setPaymentMethod] = useState("cod");

//     const handleChange = (e) => {
//         setFormData({
//             ...formData,
//             [e.target.name]: e.target.value,
//         });
//     };

//     const handlePlaceOrder = () => {
//         if (
//             !formData.name ||
//             !formData.phone ||
//             !formData.address ||
//             !formData.city ||
//             !formData.state ||
//             !formData.pincode
//         ) {
//             alert("Please fill all required fields.");
//             return;
//         }

//         alert(`Proceeding with ${paymentMethod.toUpperCase()} payment`);
//     };

//     return (
//         <div className="max-w-7xl mx-auto p-6">

//             <h1 className="text-4xl font-bold mb-8 text-center">
//                 Checkout
//             </h1>

//             <div className="grid lg:grid-cols-2 gap-10">

//                 {/* Left Side */}

//                 <div className="border rounded-xl shadow-lg p-6">

//                     <h2 className="text-2xl font-semibold mb-6">
//                         Shipping Address
//                     </h2>

//                     <div className="space-y-4">

//                         <input
//                             type="text"
//                             name="name"
//                             placeholder="Full Name"
//                             value={formData.name}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <input
//                             type="email"
//                             name="email"
//                             placeholder="Email"
//                             value={formData.email}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <input
//                             type="text"
//                             name="phone"
//                             placeholder="Phone Number"
//                             value={formData.phone}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <textarea
//                             rows="3"
//                             name="address"
//                             placeholder="Address"
//                             value={formData.address}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <input
//                             type="text"
//                             name="city"
//                             placeholder="City"
//                             value={formData.city}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <input
//                             type="text"
//                             name="state"
//                             placeholder="State"
//                             value={formData.state}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                         <input
//                             type="text"
//                             name="pincode"
//                             placeholder="Pincode"
//                             value={formData.pincode}
//                             onChange={handleChange}
//                             className="w-full border rounded-lg p-3"
//                         />

//                     </div>

//                     <h2 className="text-2xl font-semibold mt-8 mb-4">
//                         Payment Method
//                     </h2>

//                     <div className="space-y-3">

//                         <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
//                             <input
//                                 type="radio"
//                                 value="cod"
//                                 checked={paymentMethod === "cod"}
//                                 onChange={(e) => setPaymentMethod(e.target.value)}
//                             />
//                             Cash on Delivery
//                         </label>

//                         <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
//                             <input
//                                 type="radio"
//                                 value="upi"
//                                 checked={paymentMethod === "upi"}
//                                 onChange={(e) => setPaymentMethod(e.target.value)}
//                             />
//                             UPI
//                         </label>

//                         <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
//                             <input
//                                 type="radio"
//                                 value="card"
//                                 checked={paymentMethod === "card"}
//                                 onChange={(e) => setPaymentMethod(e.target.value)}
//                             />
//                             Credit / Debit Card
//                         </label>

//                     </div>

//                     {paymentMethod === "upi" && (
//                         <input
//                             type="text"
//                             placeholder="Enter UPI ID"
//                             className="w-full border rounded-lg p-3 mt-5"
//                         />
//                     )}

//                     {paymentMethod === "card" && (
//                         <div className="space-y-4 mt-5">

//                             <input
//                                 type="text"
//                                 placeholder="Card Number"
//                                 className="w-full border rounded-lg p-3"
//                             />

//                             <input
//                                 type="text"
//                                 placeholder="Card Holder Name"
//                                 className="w-full border rounded-lg p-3"
//                             />

//                             <div className="grid grid-cols-2 gap-4">

//                                 <input
//                                     type="text"
//                                     placeholder="MM/YY"
//                                     className="border rounded-lg p-3"
//                                 />

//                                 <input
//                                     type="password"
//                                     placeholder="CVV"
//                                     className="border rounded-lg p-3"
//                                 />

//                             </div>

//                         </div>
//                     )}

//                 </div>

//                 {/* Right Side */}

//                 <div className="border rounded-xl shadow-lg p-6 h-fit">

//                     <h2 className="text-2xl font-semibold mb-6">
//                         Order Summary
//                     </h2>

//                     {cart.map((item) => (
//                         <div
//                             key={item.id}
//                             className="flex justify-between border-b py-3"
//                         >
//                             <span>
//                                 {item.title} × {item.quantity}
//                             </span>

//                             <span>
//                                 ${(item.price * item.quantity).toFixed(2)}
//                             </span>
//                         </div>
//                     ))}

//                     <div className="flex justify-between mt-5">
//                         <span>Subtotal</span>
//                         <span>${cartTotal.toFixed(2)}</span>
//                     </div>

//                     <div className="flex justify-between mt-2">
//                         <span>Shipping</span>
//                         <span className="text-green-600">FREE</span>
//                     </div>

//                     <div className="flex justify-between mt-2">
//                         <span>Tax</span>
//                         <span>${(cartTotal * 0.05).toFixed(2)}</span>
//                     </div>

//                     <hr className="my-5" />

//                     <div className="flex justify-between text-2xl font-bold">
//                         <span>Total</span>
//                         <span>
//                             ${(cartTotal + cartTotal * 0.05).toFixed(2)}
//                         </span>
//                     </div>

//                     <button
//                         onClick={handlePlaceOrder}
//                         className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
//                     >
//                         Place Order
//                     </button>

//                 </div>

//             </div>

//         </div>
//     );
// };

// export default Checkout;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useDataContext from "../customHooks/useDataContext";
import { Elements } from "@stripe/react-stripe-js";
import stripePromise from "../stripe";
import StripePayment from "../components/StripePayment";
const Checkout = () => {
    const { cart, cartTotal } = useDataContext();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
    });

    const [paymentMethod, setPaymentMethod] = useState("cod");
    const [clientSecret, setClientSecret] = useState("");
    const [paymentIntentId, setPaymentIntentId] = useState("");
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handlePlaceOrder = async () => {

        if (
            !formData.name ||
            !formData.email ||
            !formData.phone ||
            !formData.address ||
            !formData.city ||
            !formData.state ||
            !formData.pincode
        ) {
            alert("Please fill all required fields.");
            return;
        }

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }


        const orderData = {
            customer: formData,
            products: cart,
            paymentMethod: paymentMethod,
            amount: cartTotal + cartTotal * 0.05
        };


        try {

            const response = await fetch(
                "http://localhost:8080/payment/create",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(orderData)
                }
            );


            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Unable to create payment");
                return;
            }
            // Save order temporarily
            localStorage.setItem(
                "pendingOrder",
                JSON.stringify({
                    customer: formData,
                    products: cart,
                    amount: cartTotal + cartTotal * 0.05,
                    paymentIntentId: data.paymentIntentId
                })
            );


            setClientSecret(data.clientSecret);
            setPaymentIntentId(data.paymentIntentId);


        } catch (error) {

            console.log(error);
            alert("Payment failed");

        }

    };
    return (
        <div className="max-w-7xl mx-auto p-6">
            <h1 className="text-4xl font-bold text-center mb-8">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Shipping Form */}
                <div className="border rounded-xl shadow-lg p-6">

                    <h2 className="text-2xl font-semibold mb-6">
                        Shipping Address
                    </h2>

                    <div className="space-y-4">

                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <textarea
                            rows="3"
                            name="address"
                            placeholder="Full Address"
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            name="city"
                            placeholder="City"
                            value={formData.city}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            name="state"
                            placeholder="State"
                            value={formData.state}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                        <input
                            type="text"
                            name="pincode"
                            placeholder="Pincode"
                            value={formData.pincode}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />

                    </div>

                    <h2 className="text-2xl font-semibold mt-8 mb-4">
                        Payment Method
                    </h2>

                    <div className="space-y-3">

                        <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
                            <input
                                type="radio"
                                value="cod"
                                checked={paymentMethod === "cod"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            💵 Cash on Delivery
                        </label>

                        <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
                            <input
                                type="radio"
                                value="upi"
                                checked={paymentMethod === "upi"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            📱 UPI
                        </label>

                        <label className="flex items-center gap-3 border rounded-lg p-3 cursor-pointer">
                            <input
                                type="radio"
                                value="card"
                                checked={paymentMethod === "card"}
                                onChange={(e) => setPaymentMethod(e.target.value)}
                            />
                            💳 Credit / Debit Card
                        </label>

                    </div>

                    {paymentMethod === "upi" && (
                        <div className="mt-5">
                            <input
                                type="text"
                                placeholder="Enter UPI ID"
                                className="w-full border rounded-lg p-3"
                            />
                        </div>
                    )}


                    {/* {
                        clientSecret && (
                            <Elements
                                stripe={stripePromise}
                                options={{ clientSecret }}
                            >
                                <StripePayment clientSecret={clientSecret} />
                            </Elements>
                        )
                    } */}

                </div>

                {/* Order Summary */}
                <div className="border rounded-xl shadow-lg p-6 h-fit">

                    <h2 className="text-2xl font-semibold mb-6">
                        Order Summary
                    </h2>

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex justify-between border-b py-3"
                        >
                            <div>
                                <p className="font-medium">{item.title}</p>
                                <p className="text-sm text-gray-500">
                                    Qty: {item.quantity}
                                </p>
                            </div>

                            <p className="font-semibold">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                        </div>
                    ))}

                    <div className="flex justify-between mt-6">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex justify-between mt-2">
                        <span>Shipping</span>
                        <span className="text-green-600">FREE</span>
                    </div>

                    <div className="flex justify-between mt-2">
                        <span>Tax (5%)</span>
                        <span>${(cartTotal * 0.05).toFixed(2)}</span>
                    </div>

                    <hr className="my-5" />

                    <div className="flex justify-between text-2xl font-bold">
                        <span>Total</span>
                        <span>
                            ${(cartTotal + cartTotal * 0.05).toFixed(2)}
                        </span>
                    </div>

                    {/* <button
                        onClick={handlePlaceOrder}
                        className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition"
                    >
                        Place Order
                    </button> */}
                    {
                        !clientSecret &&

                        <button
                            onClick={handlePlaceOrder}
                            className="w-full mt-8 bg-green-600 text-white py-3 rounded-lg"
                        >
                            Create Payment
                        </button>

                    }


                    {
                        clientSecret &&

                        <Elements
                            stripe={stripePromise}
                            options={{
                                clientSecret
                            }}
                        >

                            <StripePayment
                                clientSecret={clientSecret}
                            />

                        </Elements>

                    }
                </div>

            </div>
        </div>
    );
};

export default Checkout;