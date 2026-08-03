/**
 * ============================================================
 * Login Page
 * ============================================================
 */

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Login() {

    const navigate = useNavigate();

    const { login } = useAuth();

    const [formData, setFormData] = useState({

        email: "",
        password: ""

    });

    const [error, setError] = useState("");

    /**
     * Update form fields
     */
    const handleChange = (event) => {

        setFormData({

            ...formData,

            [event.target.name]: event.target.value

        });

    };

    /**
     * Submit login form
     */
    const handleSubmit = async (event) => {

        event.preventDefault();

        setError("");

        try {

            await login(formData);

            navigate("/dashboard");

        } catch (err) {

            setError(

                err.response?.data?.message ||

                "Login failed."

            );

        }

    };

    return (

        <div>

            <h1>Login</h1>

            {error && (

                <p style={{ color: "red" }}>

                    {error}

                </p>

            )}

            <form onSubmit={handleSubmit}>

                <div>

                    <label>Email</label>

                    <br />

                    <input

                        type="email"

                        name="email"

                        value={formData.email}

                        onChange={handleChange}

                        required

                    />

                </div>

                <br />

                <div>

                    <label>Password</label>

                    <br />

                    <input

                        type="password"

                        name="password"

                        value={formData.password}

                        onChange={handleChange}

                        required

                    />

                </div>

                <br />

                <button type="submit">

                    Login

                </button>

            </form>

            <br />

            <p>

                Don't have an account?

                <Link to="/register">

                    Register

                </Link>

            </p>

        </div>

    );

}

export default Login;