import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        const registeredUser = JSON.parse(
            localStorage.getItem("registeredUser")
        );


        if (!registeredUser) {
            alert("Please signup first");
            navigate("/signup");
            return;
        }


        if (
            registeredUser.email === email &&
            registeredUser.password === password
        ) {
            alert("Login Successful");

            localStorage.setItem(
                "user",
                JSON.stringify({
                    name: email.split("@")[0],
                    email: email
                })
            );


            navigate("/home");
        }
        else {
            alert("☠️ Danger / Toxic\n\n Email Password incorrect");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex justify-center items-center">

            <form
                onSubmit={handleLogin}
                className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md"
            >

                <h1 className="text-3xl font-bold text-center mb-6">
                    Welcome Back
                </h1>


                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border rounded-lg w-full p-3 mb-4 outline-none"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border rounded-lg w-full p-3 mb-6 outline-none"
                />

                <button
                    type="submit"
                    className="bg-black text-white w-full p-3 rounded-lg hover:bg-gray-800"
                >
                    Login
                </button>

                <p className="text-center mt-5">
                    Don't have an account?
                    <Link
                        to="/signup"
                        className="text-blue-600 ml-2 font-semibold"
                    >
                        Sign Up
                    </Link>
                </p>

            </form>

        </div>
    );
};

export default Login;