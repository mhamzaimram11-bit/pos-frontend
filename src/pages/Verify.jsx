import { useState, useRef, useEffect } from "react";
import { useToast } from "../context/ToastContext";
import { verify_code } from "../api/authApi";
import { Link, useNavigate } from "react-router-dom";
export default function Verify() {
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [code, setCode] = useState(["", "", "", ""]);
  const inputsRef = useRef([]);
  const primaryColor = "#2811F0";
  const [email, setEmail] = useState("");

  useEffect(() => {
    const storedEmail = localStorage.getItem("signupEmail");
    if (!storedEmail) {
      showToast("No email found, please signup first.", 400);
      navigate("/signup");
    } else {
      setEmail(storedEmail);
    }
  }, [navigate, showToast]);

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    if (value && index < 3) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const verificationCode = code.join("");
    if (verificationCode.length < 4) {
      showToast("✘ Please enter all 4 digits.", 400);
      return;
    }

    try {
      const response = await verify_code(email, verificationCode);
     if (response?.message) {
        showToast(`✔ ${response.message}`, 200);
        // localStorage.removeItem("signupEmail"); 
        navigate("/register"); 
      }
    } catch (err) {
      const statusCode =
        err.response?.data?.statusCode || err.statusCode || err.status || 400;
      const message =
        err.response?.data?.message || err.message || "Verification failed.";
      showToast(`✘ ${message}`, statusCode);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-r">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
        <h2
          className="text-3xl font-extrabold text-center"
          style={{ color: primaryColor }}
        >
          Enter Code
        </h2>
        <p className="text-gray-500 mt-2 text-center">
          Please enter the 4-digit code sent to your email
        </p>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6 text-center">
          <div className="verification-container">
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength="1"
                className="verification-input"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                ref={(el) => (inputsRef.current[index] = el)}
              />
            ))}
          </div>

          <button
            type="submit"
            className="w-full text-white p-3 rounded-xl transition duration-200 hover:scale-105 "
            style={{ backgroundColor: primaryColor }}
          >
            Submit
          </button>
          <p className="text-sm text-center text-gray-500">
            Back to Login?{" "}
            <Link
              to="/login"
              className="text-blue-600 hover:underline font-medium"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
