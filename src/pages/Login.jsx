import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

export default function Login() {
  const { login, token } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const primaryColor = "#2811F0";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { showToast } = useToast();

  useEffect(() => {
    if (token) {
      navigate("/dashboard", { replace: true });
    }
  }, [token, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
       const { token } = await login(email, password);

      localStorage.setItem("token", token);
      showToast(`✔ Login successfull!`, 200);

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error("Login error:", err);

      const statusCode =
        err?.response?.data?.statusCode ||
        err?.statusCode ||
        err?.status ||
        400;

      const message = err?.response?.data?.message || err?.message;

      showToast(`✘ ${message}`, statusCode);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-2xl w-96 space-y-6"
      >
        <h2
          className="text-3xl font-extrabold text-center"
          style={{ color: primaryColor }}
        >
          Login
        </h2>

        <div className=" input-field space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <div className="input-field space-y-2">
          <label className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            placeholder="Enter your password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`w-full text-white p-3 rounded-xl transition duration-200 hover:scale-105 ${
            loading ? "opacity-70 cursor-not-allowed" : ""
          }`}
          style={{ backgroundColor: primaryColor }}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center text-gray-500">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-blue-600 hover:underline font-medium"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </div>
  );
}
