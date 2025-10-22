// import { useState, useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { Link, useNavigate } from "react-router-dom";
// import { useToast } from "../context/ToastContext";

// import "../styles/index.css";

// export default function Register() {
//   const { register } = useContext(AuthContext);
//   const { showToast } = useToast();
//   const navigate = useNavigate();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [name, setName] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const primaryColor = "#2811F0";

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (password.length < 6) {
//       setError("Password must be of at least 6 characters");
//       return;
//     }
//     setError("");
//     setLoading(true);

//     try {
//       const data = await register(name, email, password);

//       if (data?.token) {
//         localStorage.setItem("token", data.token);
//       } else {
//         showToast(`✔ Signup & Login successfull!`, 200);
//         navigate("/dashboard");
//       }
//     } catch (err) {
//       console.error("Signup error:", err);

//       const statusCode =
//         err?.response?.data?.statusCode ||
//         err?.statusCode ||
//         err?.status ||
//         400;

//       const message =
//         err?.response?.data?.message ||
//         err?.message ||
//         "Signup failed, please try again.";

//       showToast(`✘ ${message}`, statusCode);
//     } finally {
//       setLoading(false);
//     }
//   };
//   return (
//     <div className="flex items-center justify-center h-screen bg-gradient-to-r">
//       <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
//         <h2
//           className="text-3xl font-extrabold text-center"
//           style={{ color: primaryColor }}
//         >
//           Register
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-6 mt-6">
//           <div className="input-field space-y-2">
//             <label className="block text-sm font-medium text-gray-700">
//               Name
//             </label>
//             <input
//               type="Text"
//               className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter your Name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               required
//             />
//           </div>

//           <div className="input-field space-y-2">
//             <label className="block text-sm font-medium text-gray-700">
//               Email
//             </label>
//             <input
//               type="email"
//               className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter your email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//           </div>

//           <div className="input-field space-y-2">
//             <label className="block text-sm font-medium text-gray-700">
//               Password
//             </label>
//             <input
//               type="password"
//               className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
//               placeholder="Enter your password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />{" "}
//             {error && <p className="error-message">{error}</p>}
//           </div>

//           <button
//             type="submit"
//             className="w-full p-3 bg-blue-600 text-white rounded-xl transition duration-200 hover:scale-105"
//             style={{ backgroundColor: primaryColor }}
//           >
//             Register
//           </button>
//         </form>

//         <p className="text-center text-sm text-gray-500 mt-4">
//           Already have an account? {" "}
//           <Link
//             to="/login"
//             className="text-blue-600 hover:underline font-medium"
//           >
//             Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }
import { useState, useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";

import "../styles/index.css";

export default function Register() {
  const { register } = useContext(AuthContext);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const primaryColor = "#2811F0";

  useEffect(() => {
    const signupEmail = localStorage.getItem("signupEmail");

    if (signupEmail) {
      setEmail(signupEmail);
    } else {
      showToast("Please verify your email first.", 400);
      navigate("/signup");
    }
  }, [navigate, showToast]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      showToast("Email missing — please verify first.", 400);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const data = await register(name, email, password);

      if (data?.token) {
        localStorage.setItem("token", data.token);
        showToast("✔ Signup & Login successful!", 200);
        navigate("/dashboard");
      } else if (data?.message) {
        showToast(`✔ ${data.message}`, 200);
        navigate("/dashboard");
      } else {
        showToast("✔ Signup completed successfully!", 200);
        navigate("/dashboard");
      }
    } catch (err) {
      console.error("Signup error:", err);

      const statusCode =
        err?.response?.data?.statusCode ||
        err?.statusCode ||
        err?.status ||
        400;

      const message =
        err?.response?.data?.message ||
        err?.message ||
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
          Register
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          {/* Name */}
          <div className="input-field space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          {/* Email */}
          <div className="input-field space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="w-full p-3 border rounded-xl bg-gray-100 text-gray-700 cursor-not-allowed"
              value={email}
              disabled
            />
          </div>

          {/* Password */}
          <div className="input-field space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && (
              <p className="error-message text-red-500 text-sm mt-1">{error}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full p-3 bg-blue-600 text-white rounded-xl transition duration-200 hover:scale-105"
            style={{ backgroundColor: primaryColor }}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
