import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { send_code } from "../api/authApi";

import "../styles/index.css";

export default function Signup() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const primaryColor = "#2811F0";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

   try {
    const response = await send_code(email);
    if (response?.status === 200 || response?.message) {
      localStorage.setItem("signupEmail", email);
      showToast(response.message);
      navigate("/verify");
    } else {
      showToast(`✘ Something went wrong, please try again.`, 400);
    }
  }catch (err) {

      const statusCode =
        err.response?.data?.statusCode ||
        err.statusCode ||
        err.status ||
        400;

      const message =
        err.response?.data?.message ||
        err.message ||
        "Signup failed, please try again.";

      showToast(`✘ ${message}`, statusCode);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
        <h2
          className="text-3xl font-extrabold text-center"
          style={{ color: primaryColor }}
        >
          Sign Up
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="input-field space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-xl transition duration-200 hover:scale-105"
            style={{ backgroundColor: primaryColor }}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Verification Code"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
           class="text-blue-600 hover:underline font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
