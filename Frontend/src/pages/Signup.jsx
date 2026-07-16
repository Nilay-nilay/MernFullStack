import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setForm({

            ...form,

            [e.target.name]: e.target.value

        });

    };

    const handleSignup = (e) => {

        e.preventDefault();

        if (
            !form.name ||
            !form.email ||
            !form.password ||
            !form.confirmPassword
        ) {
            alert("Please fill all fields");
            return;
        }

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match");
            return;
        }


        // Save signup information
        localStorage.setItem(
            "registeredUser",
            JSON.stringify({
                name: form.name,
                email: form.email,
                password: form.password
            })
        );


        alert("Signup Successful");

        navigate("/login");

    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSignup}
                className="bg-white shadow-lg rounded-lg p-8 w-96"
            >

                <h1 className="text-3xl font-bold text-center mb-6">
                    Create Account
                </h1>

                <input
                    type="text"
                    placeholder="Full Name"
                    name="name"
                    className="border w-full p-3 rounded mb-4"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    className="border w-full p-3 rounded mb-4"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    className="border w-full p-3 rounded mb-4"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                    className="border w-full p-3 rounded mb-6"
                    onChange={handleChange}
                />

                <button
                    className="bg-black text-white w-full p-3 rounded"
                >
                    Create Account
                </button>

                <p className="text-center mt-5">

                    Already have an account?

                    <Link
                        to="/login"
                        className="text-blue-600 ml-2"
                    >
                        Login
                    </Link>

                </p>

            </form>

        </div>

    );

};

export default Signup;