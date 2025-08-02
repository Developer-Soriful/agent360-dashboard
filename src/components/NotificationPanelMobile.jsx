import React, { useState } from "react";
import {
  MenuUnfoldOutlined,
  ArrowLeftOutlined,
  DashboardOutlined,
  TransactionOutlined,
  TeamOutlined,
  UserOutlined,
  SwapOutlined,
  ProfileOutlined,
  SettingOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router";

const menuItems = [
  { label: "Dashboard", key: "/", icon: <DashboardOutlined /> },
  {
    label: "Transactions",
    key: "/transactions",
    icon: <TransactionOutlined />,
  },
  { label: "Agents", key: "/agents", icon: <TeamOutlined /> },
  { label: "Customer Management", key: "/customers", icon: <UserOutlined /> },
  { label: "Pump in/out", key: "/pump", icon: <SwapOutlined /> },
  { label: "Profile", key: "/profile", icon: <ProfileOutlined /> },
  { label: "Settings", key: "/settings", icon: <SettingOutlined /> },
];

const NotificationPanelMobile = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      {/* Trigger Button (hamburger icon) */}
      <div className="sm:hidden p-4">
        <button onClick={() => setOpen(true)}>
          <MenuUnfoldOutlined className="text-xl" />
        </button>
      </div>

      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar Panel */}
      <div
        className={`fixed sm:hidden top-0 left-0 h-full w-[80%] max-w-xs z-50 bg-white transform transition-transform duration-300 ease-in-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-[#A61111] text-white w-[50px] h-[50px] rounded-full relative">
              <span className="absolute text-xs font-bold top-3 right-2">
                360
              </span>
              <span className="absolute text-3xl left-3 top-0">a</span>
            </div>
            <span className="text-xl font-bold">agent360</span>
          </div>
          <button onClick={() => setOpen(false)}>
            <ArrowLeftOutlined className="text-gray-600 text-lg" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col p-4 gap-3">
          {menuItems.map((menu) => (
            <NavLink
              key={menu.key}
              to={menu.key}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? "flex items-center gap-3 py-2 px-4 rounded-xl bg-[#b11226] text-white"
                  : "flex items-center gap-3 py-2 px-4 rounded-xl hover:bg-[#b11226] hover:text-white transition"
              }
            >
              {menu.icon}
              <span>{menu.label}</span>
            </NavLink>
          ))}
        </div>

        {/* Logout */}
        <div className="mt-auto p-4 border-t">
          <button
            onClick={() => {
              console.log("Logging out...");
              setOpen(false);
            }}
            className="flex items-center gap-3 text-[#a0141c] font-medium"
          >
            <LogoutOutlined />
            Log Out
          </button>
        </div>
      </div>
    </>
  );
};

export default NotificationPanelMobile;
