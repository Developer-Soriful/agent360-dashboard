import { Menu } from "antd";
import {
  DashboardOutlined,
  UserOutlined,
  TeamOutlined,
  SettingOutlined,
  LogoutOutlined,
  ProfileOutlined,
  TransactionOutlined,
  SwapOutlined,
} from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router";

const SidebarMenu = () => {
  const navigate = useNavigate();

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

  const handleClick = ({ key }) => {
    navigate(key);
  };

  return (
    <div
      style={{
        width: 296,
        height: "100vh",
        background: "#fff",
        borderRight: "1px solid #f0f0f0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding: "24px 16px",
          fontWeight: "bold",
          fontSize: "20px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <div
          style={{
            backgroundColor: "#A61111",
            color: "white",
            height: "65px",
            width: "65px",
            borderRadius: "100%",
            position: "relative",
          }}
        >
          <span
            style={{
              top: 15,
              right: 10,
              position: "absolute",
              fontWeight: "bold",
              fontSize: 12,
            }}
          >
            360
          </span>
          <span
            style={{
              fontSize: "50px",
              position: "absolute",
              left: 10,
              top: -2,
            }}
          >
            a
          </span>
        </div>
        <span
          style={{
            fontSize: 27,
          }}
        >
          agent360
        </span>
      </div>

      {/* Menu */}
      <div className="flex flex-col justify-center items-start ml-4 gap-5">
        {menuItems.map((menu) => {
          return (
            <NavLink
              to={menu.key}
              className={({ isActive, isPending }) =>
                isPending
                  ? "pending"
                  : isActive
                  ? "flex gap-2 py-1 px-4 rounded-2xl duration-200 cursor-pointer bg-[#b11226] text-white"
                  : "flex gap-2 py-1 px-4 rounded-2xl duration-200 cursor-pointer hover:bg-[#b11226] hover:text-white"
              }
            >
              <span>{menu.icon}</span>
              <span>{menu.label}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Logout */}
      <div
        style={{
          padding: "16px",
          borderTop: "1px solid #f0f0f0",
        }}
      >
        <div
          onClick={() => console.log("Logging out...")}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            color: "#a0141c",
            fontWeight: 500,
          }}
        >
          <LogoutOutlined /> Log Out
        </div>
      </div>
    </div>
  );
};

export default SidebarMenu;
