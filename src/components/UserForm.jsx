import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FiArrowRight } from "react-icons/fi";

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
    const temp = {};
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

    console.log(process.env.REACT_APP_API_URL)

    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/users`, formData);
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
    <section className="py-4 px-4 md:py-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold uppercase font-brand text-green-800 mb-2">
            JOIN NAMS
          </h1>
          <p className="text-gray-600">Zero Investment - Maximum Opportunity</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Info & Quick Actions */}
          <div className="space-y-6">
            {/* Info Card */}
            <div
              onClick={() => navigate('/info-page')}
              className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6 cursor-pointer hover:shadow-lg transition-all duration-300 relative"
            >
              <h3 className="text-xl font-bold text-green-700 mb-2">
                What is NAMS?
              </h3>
              <p className="text-gray-600">
                Namma sristi - Zero Utilization. Learn about our mission and vision.
              </p>
              <div className="absolute bottom-4 right-4">
                <FiArrowRight className="text-green-600 w-6 h-6" />
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Connect</h3>
              <div className="space-y-3">
                <button
                  className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg font-semibold hover:from-green-700 hover:to-blue-700 transition-all duration-300 hover:scale-105"
                  type="button"
                  onClick={() => window.open('https://wa.me/916366354532?text=I%20am%20interested%20in%20Business%20or%20Career%20opportunities', '_blank', 'noopener noreferrer')}
                >
                  💬 Ask me anything!
                </button>
                <button
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-300 hover:scale-105"
                  type="button"
                  onClick={() => window.open('https://wa.me/916366354532?text=I%20am%20interested%20in%20Business%20or%20Career%20opportunities', '_blank', 'noopener noreferrer')}
                >
                  🚀 Get career / business opportunities
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-6 text-center">
              Register Your Interest
            </h2>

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

            <form onSubmit={handleSubmit} className="space-y-4">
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
                  placeholder="Enter your full name"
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
                  placeholder="9876543210"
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
                  placeholder="560001 or Bangalore"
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
                  placeholder="Enter your complete address"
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
              <div className="flex flex-col sm:flex-row gap-3 sm:justify-between pt-6">
                <button
                  type="button"
                  onClick={handleCancel}
                  className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition font-medium"
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white rounded-lg transition font-medium"
                >
                  Submit Registration
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
