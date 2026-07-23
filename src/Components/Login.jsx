import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
const Login = () => {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const { email, password } = formData;

    let handleInput = (e) => {

        let key = e.target.name;
        let value = e.target.value;

        setFormData({
            ...formData,
            [key]: value
        });

    };

    let handleLogin = async (e) => {

        e.preventDefault();

        // Validation

        if (email === "" || password === "") {

            toast.error("Please fill all the fields");

            return;

        }

        try {

            let response = await axios.get(
                "http://localhost:4000/users"
            );

            let users = response.data;

            let user = users.find((ele) => {

                return (
                    ele.email === email &&
                    ele.password === password
                );

            });

            if (user) {
                localStorage.setItem("loggedInUser", JSON.stringify(user));
                toast.success("Login Successful");
                navigate("/");

            } else {

                toast.error("Invalid Email or Password");

            }

        }

        catch (err) {

            console.log(err);

            toast.error("Server Error");

        }

    };

    return (
        <>
            <div className="login-page">

                <div className="login-card">

                    <h1>SHOPVERSE</h1>

                    <h2>Welcome Back 👋</h2>

                    <form onSubmit={handleLogin}>

                        <div className="input-box">

                            <label>Email</label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                name="email"
                                value={email}
                                onChange={handleInput}
                            />

                        </div>

                        <div className="input-box">

                            <label>Password</label>

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                name="password"
                                value={password}
                                onChange={handleInput}
                            />

                            <span
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </span>

                        </div>

                        <div className="options">

                            <div>

                                <input type="checkbox" />

                                <label> Remember Me</label>

                            </div>

                            <a href="#">
                                Forgot Password?
                            </a>

                        </div>

                        <button type="submit">Login</button>

                    </form>

                    <p>

                        Don't have an account?

                        <Link to="">
                            {" "}Register
                        </Link>

                    </p>

                </div>

            </div>
        </>
    );
};

export default Login;