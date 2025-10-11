import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MenuBar() {
  const menuItems = [
    {
      label: "NAMS PRODUCTS",
      subtitle: "",
      link: "https://vyaparapp.in/store/nammasristiallinone2",
      dropdown: [
        {
          name: "ALL PRODUCTS",
          link: "https://vyaparapp.in/store/nammasristiallinone2",
        },
        {
          name: "ALL GROCERY & FOODS",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_2e1939",
        },
        {
          name: "BEAUTY & PERSONAL CARE",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_2ca3e7",
        },
        {
          name: "COFFEE, TEA & BEVERAGES",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_224905",
        },
        {
          name: "HEALTH, DIET & NUTRITION",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_01d64d",
        },
        {
          name: "SNACKS",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_67d648",
        },
        {
          name: "KERAMRUTH PRODUCTS",
          link: "https://erp.keramruth.com",
        },
      ],
    },
    {
      label: "NAMS SERVICES",
      subtitle: "",
      link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_1de1bd",
      dropdown: [
        {
          name: "ALL SERVICES",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_1de1bd",
        },
        {
          name: "BOOK CATALOGUE/KANNADA",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_735db8",
        },
        {
          name: "INDIAN POST OFFICE",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_8abb13",
        },
      ],
    },
    {
      label: "NAMS PRODUCTS",
      subtitle: "WHOLE SALE",
      link: "https://vyaparapp.in/store/namsdistribution",
    },
    {
      label: "NAMS (SUPPLIER)",
      subtitle: "Brands",
      link: "https://vyaparapp.in/store/namssuppliers",
      dropdown: [
        { name: "NAMS BRANDS", link: "https://vyaparapp.in/store/namssuppliers" },
        { name: "NAMS-FPO", link: "https://api1.vyaparapp.in/store/namssuppliers/items/share_d9b7f8" },
        { name: "NAMS-KERAMRUTH", link: "https://api1.vyaparapp.in/store/namssuppliers/items/share_46cf8e" },
        { name: "NAMS-NOFH", link: "https://api1.vyaparapp.in/store/namssuppliers/items/share_f35696" },
        { name: "NAMS-AAVISHJIA", link: "https://api1.vyaparapp.in/store/namssuppliers/items/share_f617ed" },
        { name: "NAMS-DXN", link: "https://api1.vyaparapp.in/store/namssuppliers/items/share_605ee0" }
      ],
    },
    {
      label: "NAMS",
      subtitle: "HELP CENTER",
      link: "#",
      dropdown: [
        { name: "ADMIN SUPPORT", subtitle: "6366354532", link: "tel:6366354532" },
        { name: "PRODUCT TECHNICAL SUPPORT", subtitle: "6366354533", link: "tel:6366354533" },
        { name: "CUSTOMER CARE", subtitle: "6366354534", link: "tel:6366354534" },
        { name: "NAMS SERVICES", subtitle: "6366354536", link: "tel:6366354536" },
        { name: "CHAT", subtitle: "6366354532", link: "https://wa.me/6366354532" },
      ],
    },
    { label: "WHAT IS NAMS?", subtitle: "Zero Investment", link: "/login" },
  ];

  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  const openInNewTab = (url) => window.open(url, "_blank", "noopener,noreferrer");

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-4 lg:max-w-none lg:mx-0 lg:px-6">
        <div className="flex items-center justify-between h-14 px-4 lg:px-6">
          {/* Left Side (can add logo if needed) */}
          <div className="flex-shrink-0 flex flex-row gap-10 items-center ">
            <span className="text-white font-semibold text-2xl">namspro.com</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item, index) => (
              <div className="relative group" key={index}>
                <button
                  onClick={() => {
                    if (item.label === "JOIN NAMS") navigate('/join');
                    else openInNewTab(item.link);
                  }}
                  className="flex flex-col items-center text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition"
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">{item.label}</span>
                    {item.dropdown && <span className="text-xs">▼</span>}
                  </div>
                  {item.subtitle && (
                    <span className="text-xs text-blue-100 opacity-90">{item.subtitle}</span>
                  )}
                </button>

                {/* Dropdown */}
                {item.dropdown && (
                  <div className="absolute left-0 pt-2 hidden group-hover:block z-50">
                    <div className="bg-white text-black rounded shadow-lg min-w-[220px]">
                      {item.dropdown.map((sub, i) => (
                        <a
                          key={i}
                          href={sub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-4 py-2 hover:bg-blue-100 first:rounded-t last:rounded-b"
                        >
                          <div className="font-medium text-gray-800">{sub.name}</div>
                          {sub.subtitle && <div className="text-xs text-gray-600">{sub.subtitle}</div>}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex justify-end flex-1">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-blue-600/95">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {menuItems.map((item, idx) => (
              <div key={idx} className="border-b border-blue-500/40">
                <button
                  onClick={() => {
                    if (item.dropdown) toggleDropdown(idx);
                    else if (item.label === "JOIN NAMS") navigate('/join');
                    else openInNewTab(item.link);
                  }}
                  className="w-full text-left text-white px-2 py-3 flex justify-between items-center"
                >
                  <div>
                    <span className="font-semibold">{item.label}</span>
                    {item.subtitle && (
                      <div className="text-xs text-blue-100 opacity-90">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                  {item.dropdown && (
                    <span
                      className={`transform transition-transform duration-200 ${
                        openDropdown === idx ? "rotate-180" : "rotate-0"
                      }`}
                    >
                      ▼
                    </span>
                  )}
                </button>

                {openDropdown === idx && item.dropdown && (
                  <div className="bg-blue-700/90">
                    {item.dropdown.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-2 text-sm hover:bg-blue-500"
                      >
                        <div className="font-medium text-white">{sub.name}</div>
                        {sub.subtitle && (
                          <div className="text-xs text-blue-200">
                            {sub.subtitle}
                          </div>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
      {/* navigation handles opening the join page */}
    </nav>
  );
}
