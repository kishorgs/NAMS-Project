import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoMenu, IoClose, IoChevronDown } from "react-icons/io5";
import namsLogoEnglish from "../images/NAMS_logo_English.png";

export default function MenuBar() {
  const menuItems = [
    {
      label: "Home",
      link: "/"
    },
    {
      label: "What is NAMS?",
      subtitle: "Know us",
      link: "/info-page"
    },
    {
      label: "PRODUCTS",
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
        {
          name: "NAMS PRODUCTS",
          link: "https://vyaparapp.in/store/nammasristiallinone2",
        },
      ],
    },
    {
      label: "SERVICES",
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
        {
          name: "NAMS SERVICES",
          link: "https://api1.vyaparapp.in/store/nammasristiallinone2/items/share_1de1bd",
        }
      ],
    },
    {
      label: "PRODUCTS",
      subtitle: "WHOLE SALE",
      link: "https://vyaparapp.in/store/namsdistribution",
    },
    {
      label: "DISTRIBUTOR PRODUCTS",
      subtitle: "SUPPLIER",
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
      label: "HELP CENTER",
      link: "#",
      dropdown: [
        { name: "ADMIN SUPPORT", subtitle: "6366354532", link: "tel:6366354532" },
        { name: "PRODUCT TECHNICAL SUPPORT", subtitle: "xxxxxxxxxx", link: "#" },
        { name: "CUSTOMER CARE", subtitle: "xxxxxxxxxx", link: "#" },
        { name: "NAMS SERVICES", subtitle: "xxxxxxxxxx", link: "#" },
        { name: "ASK ME ANYTHING?", subtitle: "6366354532", link: "https://wa.me/6366354532" },
      ],
    },
    { label: "JOIN NAMS", subtitle: "Zero Investment", link: "/join" },
  ];

  const [open, setOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  const openInNewTab = (url) => window.open(url, "_blank", "noopener,noreferrer");

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  return (
    <nav className="bg-gradient-to-r from-green-50 to-blue-50 shadow-lg border-b border-green-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <img src={namsLogoEnglish} alt="NAMS Logo" className="h-10 w-10" />
            <div>
              <h1 className="text-xl font-bold text-red-800">NAMS</h1>
              <p className="text-xs text-blue-600">namspro.com</p>
            </div>
          </div>


          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <div className="relative group" key={index}>
                <button
                  onClick={() => {
                    if (item.label === "JOIN NAMS") {
                      navigate('/join');
                    } else if (item.link.startsWith('/')) {
                      navigate(item.link); 
                    } else {
                      openInNewTab(item.link); 
                    }
                  }}
                  className="flex items-center px-3 py-2 text-green-700 hover:text-green-800 hover:bg-green-100 rounded-md transition-colors font-medium text-sm"
                >
                  <span>{item.label}</span>
                  {item.dropdown && <IoChevronDown className="ml-1 h-4 w-4" />}
                </button>

                {/* Dropdown */}
                {item.dropdown && (
                  <div className="absolute left-0 mt-1 hidden group-hover:block z-50">
                    <div className="bg-white rounded-md shadow-lg border border-green-200 min-w-[240px] py-2">
                      {item.dropdown.map((sub, i) => (
                        <a
                          key={i}
                          href={sub.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block px-4 py-2 text-sm text-green-700 hover:bg-green-50 hover:text-green-800 transition-colors"
                        >
                          <div className="font-medium">{sub.name}</div>
                          {sub.subtitle && <div className="text-xs text-gray-500 mt-1">{sub.subtitle}</div>}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md text-green-700 hover:text-green-800 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              {open ? (
                <IoClose className="h-6 w-6" />
              ) : (
                <IoMenu className="h-6 w-6" />
              )}
            </button>
          </div>

        </div>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden border-t border-green-200 bg-gradient-to-r from-green-50 to-blue-50">
          <div className="px-4 py-4 space-y-2">
            {menuItems.map((item, idx) => (
              <div key={idx}>
                <button
                  onClick={() => {
                    if (item.dropdown) toggleDropdown(idx);
                    else if (item.label === "JOIN NAMS") navigate('/join');
                    else if (item.link.startsWith('/')) navigate(item.link);
                    else openInNewTab(item.link);
                  }}
                  className="w-full text-left px-3 py-2 text-green-700 hover:text-green-800 hover:bg-green-100 rounded-md flex justify-between items-center font-medium"
                >
                  <span>{item.label}</span>
                  {item.dropdown && (
                    <IoChevronDown
                      className={`h-4 w-4 transform transition-transform duration-200 ${
                        openDropdown === idx ? "rotate-180" : "rotate-0"
                      }`}
                    />
                  )}
                </button>

                {openDropdown === idx && item.dropdown && (
                  <div className="ml-4 mt-2 space-y-1">
                    {item.dropdown.map((sub, i) => (
                      <a
                        key={i}
                        href={sub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-3 py-2 text-sm text-green-600 hover:text-green-800 hover:bg-green-50 rounded-md"
                      >
                        <div className="font-medium">{sub.name}</div>
                        {sub.subtitle && (
                          <div className="text-xs text-gray-500 mt-1">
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
