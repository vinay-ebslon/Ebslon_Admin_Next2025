import React from "react";
import logo from "../assets/img/logo.png";

export default function Sidebar() {
  const sidebarmenu = [
    {
      id: 1,
      name: "Dashboard",
      link: "/",
    },
    {
      id: 2,
      name: "Client Testimonial",
      link: "/client-testimonial",
    },
    {
      id: 3,
      name: "Blog",
      link: "/blog/view",
    },
    {
      id: 3,
      name: "Blog Category",
      link: "/blog/category/list",
    },
    {
      id: 4,
      name: "Team",
      link: "/team/add",
    },

    {
      id: 5,
      name: "Logout",
      link: "/login",
    },
  ];

  return (
    <div className="h-full w-[18rem] bg-white overflow-y-auto">
      <div className="flex items-center justify-center shadow-sm py-4 border-b border-slate-400">
        <img src={logo} alt="logo" className="w-36 h-14 object-contain" />

        {/* <h2 className="text-2xl font-semibold ml-2">EBSLON</h2> */}
      </div>
      <div className="mt-4">
        <ul>
          {sidebarmenu.map((item) => (
            <li key={item.id}>
              <a
                href={item.link}
                className="block px-4 py-2 hover:bg-[#fcaf46]  border-b border-[#94a3b838] transition duration-300 ease-in-out focus:outline-none focus:bg-[#fcaf46]  focus:border-[#fcaf46]"
                style={{
                  backgroundColor:
                    window.location.pathname === item.link ? "#e2e8f0" : "",
                }}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
