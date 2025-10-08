import React, { useState } from "react";

export default function MenuBar() {
  const menuItems = [
    {
      label: "NAMS Products",
      subtitle: "",
      link: "https://vyaparapp.in/store/nammasristiallinone2",
      dropdown: [
        { name: "ALL GROCERY & FOODS", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_2e1939" },
        { name: "BEAUTY & PERSONAL CARE", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_2ca3e7" },
        { name: "COFFEE, TEA & BEVERAGES", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_224905" },
        { name: "HEALTH, DIET & NUTRITION", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_01d64d" },
        { name: "SNACKS", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_67d648" },
      ],
    },
    {
      label: "NAMS Services",
      subtitle: "",
      link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_1de1bd",
      dropdown: [
        { name: "BOOK CATALOGUE/KANNADA", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_735db8" },
        { name: "INDIAN POST OFFICE", link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_8abb13" },
      ],
    },
    { label: "NAMS (Distribution)", subtitle: "WHOLE SALE", link: "/bulk-orders" },
    { label: "NAMS (Supplier)", subtitle: "Brands", link: "https://vyaparapp.in/store/namssd" },
    { label: "NAMS", subtitle: "HELP CENTER", link: "/customer-services" },
    { label: "Join NAMS", subtitle: "Zero Investment", link: "/login" },
  ];

  const openInNewTab = (url) => window.open(url, "_blank", "noopener,noreferrer");

  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // mobile dropdown tracker

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <nav className="bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-4 lg:max-w-none lg:mx-0 lg:px-6">
        <div className="flex items-center justify-between h-14">
          <div className="flex items-center">
            <div className="text-lg font-bold">NAMS</div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {menuItems.map((item, index) => (
              <div className="relative group" key={index}>
                <button
                  onClick={() => openInNewTab(item.link)}
                  className="flex flex-col items-center text-white font-semibold px-3 py-2 rounded hover:bg-blue-700 transition"
                >
                  <div className="flex items-center space-x-1">
                    <span className="text-sm">{item.label}</span>
                    {item.dropdown && <span className="text-xs">▼</span>}
                  </div>
                  {item.subtitle && <span className="text-xs text-blue-100 opacity-90">{item.subtitle}</span>}
                </button>

                {item.dropdown && (
                  <div className="hidden group-hover:flex flex-col absolute top-full left-0 mt-2 bg-white rounded shadow z-50 min-w-[220px]">
                    {item.dropdown.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-white"
              aria-expanded={open}
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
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
                  onClick={() => (item.dropdown ? toggleDropdown(idx) : openInNewTab(item.link))}
                  className="w-full text-left text-white px-2 py-3 flex justify-between items-center"
                >
                  <div>
                    <span className="font-semibold">{item.label}</span>
                    {item.subtitle && <div className="text-xs text-blue-100 opacity-90">{item.subtitle}</div>}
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

                {item.dropdown && openDropdown === idx && (
                  <div className="bg-blue-50 text-gray-800">
                    {item.dropdown.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-2 text-sm hover:bg-blue-100"
                      >
                        {sub.name}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
