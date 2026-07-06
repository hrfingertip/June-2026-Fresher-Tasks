import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await api.post("/auth/login", formData);

    const token = response.data.token;

    // store token
    localStorage.setItem("token", token);

    // decode JWT
    const payload = JSON.parse(atob(token.split(".")[1]));
    const role = payload.role;   // IMPORTANT

    // role-based navigation
    if (role === "ADMIN" || role === "ORGANIZER") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }

  } catch (error) {
    console.log(error);
    alert("Invalid Credentials");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-slate-900 to-slate-700">

      <form
        onSubmit={handleSubmit}
        className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-2xl w-[400px] border border-white/20"
      >

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-cyan-400 mb-2">
            Audition App
          </h1>

          <p className="text-gray-300">
            Welcome Back 👋
          </p>
        </div>

        {/* Email */}
        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          className="w-full p-3 mb-4 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400"
          onChange={handleChange}
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          className="w-full p-3 mb-6 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-cyan-400"
          onChange={handleChange}
        />

        {/* Button */}
        <button
          className="w-full bg-cyan-500 hover:bg-cyan-600 transition duration-300 p-3 rounded-lg text-lg font-semibold"
        >
          Login
        </button>

        {/* Register Link */}
        <p className="text-center text-gray-300 mt-5">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-cyan-400 hover:underline"
          >
            Register
          </Link>
        </p>

      </form>
    </div>
  );
}

export default Login;