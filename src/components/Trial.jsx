
 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

// ✅ Free Trial Section
const FreeTrial = () => {
  return (
    <section className="flex flex-col items-center justify-center text-center bg-white py-20 px-4 md:px-8 lg:px-16 w-full">
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-3xl font-bold text-[#1f3b82] mb-4">
        Start Your Free Trial Now!
      </h2>
      <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl">
        Sign up now to claim your FREE 7-day trial of KidsReading Gold!
      </p>
    </section>
  );
};

// ✅ Login Page
const LoginPage = () => {
  const navigate = useNavigate();
  const [isSignUp, setIsSignUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (isSignUp && !formData.firstName.trim())
      newErrors.firstName = "First name is required";
    if (isSignUp && !formData.lastName.trim())
      newErrors.lastName = "Last name is required";
    if (!formData.email.includes("@")) newErrors.email = "Enter a valid email";
    if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) navigate("/library");
  };

  return (
    <div className="flex flex-col items-center justify-center bg-white min-h-screen">
      {/* ✅ Free Trial Section */}
      <FreeTrial />

      {/* ✅ Login / Signup Section */}
      <div
        className={`min-h-screen flex flex-col items-center justify-center bg-[#a9dfed] px-4 w-full ${
          isSignUp ? "mt-10 sm:mt-0" : ""
        }`}
      >
        {/* Social Buttons */}
        <div className="w-full max-w-md flex flex-col gap-4 mb-6 mt-8 sm:mt-0">
          <button className="flex items-center justify-center gap-3 w-full bg-white text-lg text-black py-3 rounded-full font-bold shadow transition tracking-wider hover:bg-gray-100">
            <img src="/KIDS/google.png" alt="Google" className="w-6 h-6" />
            SIGN UP WITH GOOGLE
          </button>
          <button className="flex items-center justify-center gap-3 w-full bg-black text-lg text-white py-3 rounded-full font-semibold shadow tracking-wider transition hover:bg-gray-900">
            <img src="/KIDS/apple.png" alt="Apple" className="w-6 h-6" />
            CONTINUE WITH APPLE
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-2 w-full max-w-md text-gray-500 mb-6">
          <hr className="flex-grow border-t border-blue-300" />
          <span>or</span>
          <hr className="flex-grow border-t border-blue-300" />
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col w-full max-w-md gap-4 mb-6"
        >
          {isSignUp && (
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm mt-1">{errors.firstName}</p>
                )}
              </div>
              <div className="flex-1">
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm mt-1">{errors.lastName}</p>
                )}
              </div>
            </div>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.email && (
            <p className="text-red-500 text-sm">{errors.email}</p>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full py-3 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password}</p>
          )}

          {/* Submit Button */}
          <div className="flex justify-center items-center w-full mt-2">
            <button
              type="submit"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className={`px-10 py-3 rounded-md font-semibold text-lg transition-colors duration-300 ${
                hovered ? "bg-orange-500 text-white" : "bg-[#F47C26] text-white"
              }`}
            >
              {hovered
                ? "GET STARTED FOR FREE"
                : isSignUp
                ? "GET STARTED"
                : "START READING"}
            </button>
          </div>
        </form>

        {/* Footer Links */}
        <div className="flex flex-col items-center gap-2 text-center text-gray-800 mt-4 max-w-md">
          <p className="text-xl">
            By continuing, you agree to our{" "}
            <span className="underline font-semibold cursor-pointer">
              Terms of service
            </span>{" "}
            and{" "}
            <span className="underline font-semibold cursor-pointer">
              Privacy policy
            </span>
          </p>

          {isSignUp ? (
            <p className="text-xl">
              Already have a KidsReading account?{" "}
              <span
                onClick={() => setIsSignUp(false)}
                className="font-semibold underline cursor-pointer"
              >
                Log In Here
              </span>
            </p>
          ) : (
            <p className="text-xl">
              New to KidsReading?{" "}
              <span
                onClick={() => setIsSignUp(true)}
                className="font-semibold underline cursor-pointer"
              >
                Sign Up
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
