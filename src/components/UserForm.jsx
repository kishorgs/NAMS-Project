import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UserForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    pincode: "",
    address: "",
    role: "",
  });

  const [errors, setErrors] = useState({});
  const [toast, setToast] = useState(null);

  const validate = () => {
    let temp = {};
    if (!formData.name.trim()) temp.name = "Name is required";
    if (!formData.mobile) temp.mobile = "Mobile number is required";
    else if (!/^[6-9]\d{9}$/.test(formData.mobile))
      temp.mobile = "Enter valid 10-digit number";
    if (!formData.role) temp.role = "Please select a role";
    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:5000/api/users", formData);
      setToast({ type: "success", text: "Submitted successfully" });
      handleCancel();
    } catch (err) {
      console.error(err);
      setToast({
        type: "error",
        text:
          err.response?.data?.message || err.message || "Submit failed",
      });
    }
  };

  const handleCancel = () => {
    setFormData({
      name: "",
      mobile: "",
      pincode: "",
      address: "",
      role: "",
    });
    setErrors({});
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <div className="min-h-screen w-full bg-white">
      <div className="relative min-h-screen">
        {/* Top Row: Back Button and Card */}
        <div className="w-full px-4 py-4 flex items-center gap-4">
          {/* Back button */}
          <button
            onClick={() => navigate("/")}
            className="flex-shrink-0 bg-white/90 hover:bg-white px-3 py-1 rounded-md text-sm text-gray-800 shadow"
          >
            ← Back
          </button>

          {/* Info Card */}
          <div
            onClick={() => navigate('/info-page')}
            className="flex-1 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg p-4 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 relative"
          >
            <h3 className="text-lg font-bold text-blue-700 mb-1">
              What is NAMS..?
            </h3>
            <p className="text-sm text-gray-600">
              namma Sristi
            </p>
            <div className="absolute bottom-3 right-3">
              <svg
                className="w-6 h-6 text-blue-600 animate-bounce"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Buttons Below */}
        <div className="w-full justify-center items-center text-center flex flex-col px-4 gap-4">
          <button
            className="px-5 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-700 transition"
            type="button"
            onClick={() => window.open('https://wa.me/916366354532?text=I%20am%20interested%20in%20Business%20or%20Career%20opportunities', '_blank', 'noopener noreferrer')}
          >
            Ask me anything!
          </button>
          <button
            className="px-5 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-700 transition"
            type="button"
            onClick={() => window.open('https://wa.me/916366354532?text=I%20am%20interested%20in%20Business%20or%20Career%20opportunities', '_blank', 'noopener noreferrer')}
          >
             Get career / business opportunities
          </button>
        </div>

        <h6 className="text-center my-4">OR</h6>

        {/* Toast */}
        {toast && (
          <div
            className={`fixed right-4 top-4 z-50 px-4 py-2 rounded shadow ${
              toast.type === "success"
                ? "bg-green-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {toast.text}
          </div>
        )}

        <div className="min-h-screen w-full bg-white">
          <div className="max-w-4xl mx-auto w-full h-full p-8">
            <h1 className="text-3xl font-bold text-blue-700 mb-6">
              User Information
            </h1>

            <form onSubmit={handleSubmit} className="space-y-4 h-full overflow-auto pr-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className={`mt-1 w-full px-3 py-2 border ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                )}
              </div>

              {/* Mobile */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="mobile"
                  value={formData.mobile}
                  onChange={(e) =>
                    setFormData({ ...formData, mobile: e.target.value })
                  }
                  maxLength="10"
                  className={`mt-1 w-full px-3 py-2 border ${
                    errors.mobile ? "border-red-500" : "border-gray-300"
                  } rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400`}
                />
                {errors.mobile && (
                  <p className="text-xs text-red-500 mt-1">{errors.mobile}</p>
                )}
              </div>

              {/* Pincode */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Pincode / Location (optional)
                </label>
                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={(e) =>
                    setFormData({ ...formData, pincode: e.target.value })
                  }
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Address
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={(e) =>
                    setFormData({ ...formData, address: e.target.value })
                  }
                  rows="2"
                  className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>
              </div>

              {/* Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                  className={`mt-1 w-full px-3 py-2 border ${
                    errors.role ? "border-red-500" : "border-gray-300"
                  } rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-400`}
                >
                  <option value="">-- Select Role --</option>
                  <option value="Customer">Customer</option>
                  <option value="Retailer">Retailer</option>
                  <option value="Distributor">Distributor</option>
                  <option value="Supplier">Supplier</option>
                </select>
                {errors.role && (
                  <p className="text-xs text-red-500 mt-1">{errors.role}</p>
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-between pt-3">
                <button
                  type="button"
                  onClick={() => {
                    handleCancel();
                    navigate(-1);
                  }}
                  className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-md transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
