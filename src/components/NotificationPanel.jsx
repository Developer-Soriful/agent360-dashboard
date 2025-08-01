import { Avatar, Space } from "antd";
import {
  UserOutlined,
  BellOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";

// এখানে আপনার ডেটা অপরিবর্তিত থাকবে।
const notificationsData = [
  {
    id: 1,
    icon: <BellOutlined className="text-pink-500" />,
    title: "You fixed a bug.",
    time: "Just now",
    type: "bug",
  },
  {
    id: 2,
    icon: <UserOutlined className="text-indigo-500" />,
    title: "New user registered.",
    time: "59 minutes ago",
    type: "user",
  },
  {
    id: 3,
    icon: <BellOutlined className="text-pink-500" />,
    title: "You fixed a bug.",
    time: "12 hours ago",
    type: "bug",
  },
  {
    id: 4,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 text-gray-500"
      >
        <path
          fillRule="evenodd"
          d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.75 18a7.5 7.5 0 0114.789-3.37.75.75 0 01.563.676l1.957 2.61C19.193 21.289 20 22.25 20 23.25a.75.75 0 01-.75.75h-16.5a.75.75 0 01-.75-.75c0-1 1.807-1.961 3.461-3.37l1.957-2.61a.75.75 0 01.563-.676A7.5 7.5 0 013.75 18z"
          clipRule="evenodd"
        />
      </svg>
    ),
    title: "Andi Lane subscribed t...",
    time: "Today, 11:59 AM",
    type: "subscription",
  },
];

const agentsData = [
  {
    id: 1,
    name: "Natali Craig",
    imgSrc:
      "https://images.unsplash.com/photo-1537107041341-713aaa2a234c?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "Drew Cano",
    imgSrc:
      "https://plus.unsplash.com/premium_photo-1690579805307-7ec030c75543?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Andi Lane",
    imgSrc:
      "https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Kate Morrison",
    imgSrc:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    name: "Melody Macy",
    imgSrc:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const transactionsData = [
  {
    id: 1,
    name: "Isabella Moreau",
    date: "03 Jun 2025, 05:15 PM",
    amount: "-₦120.52",
    isPositive: false,
    imgSrc:
      "https://plus.unsplash.com/premium_photo-1673866484792-c5a36a6c025e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    name: "James Carter",
    date: "02 Jun 2025, 06:10 PM",
    amount: "+₦252.65",
    isPositive: true,
    imgSrc:
      "https://plus.unsplash.com/premium_photo-1689977807477-a579eda91fa2?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    name: "Mia Andersen",
    date: "02 Jun 2025, 08:10 PM",
    amount: "+₦14.28",
    isPositive: true,
    imgSrc:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    name: "Emma Johnson",
    date: "01 Jun 2025, 08:30 AM",
    amount: "-₦20.00",
    isPositive: false,
    imgSrc:
      "https://images.unsplash.com/photo-1532074205216-d0e1f4b87368?q=80&w=741&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const NotificationPanel = () => {
  return (
    <div className="bg-white rounded-lg shadow-md min-w-[250px] h-[600px] overflow-y-auto">
      <div className="p-6">
        <h5 className="text-[14px] font-semibold text-gray-800 mb-4">
          Notifications
        </h5>
        <div className="space-y-2">
          {notificationsData.map((item) => (
            <div key={item.id} className="flex items-start gap-2">
              <div className="rounded-full p-2">{item.icon}</div>
              <div>
                <h6 className="text-[12px] font-semibold text-gray-700">
                  {item.title}
                </h6>
                <p className="text-xs text-gray-500">{item.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Agents Card */}
      <div className="p-6">
        <h5 className="text-[14px] font-semibold text-gray-800 ">New agents</h5>
        <div className="space-y-2">
          {agentsData.map((item) => (
            <div
              key={item.id}
              className="flex gap-2 items-center space-x-3 py-2"
            >
              <Avatar src={item.imgSrc} size="small" />
              <span className="text-[12px] text-gray-700">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Transactions Card */}
      <div className="p-6">
        <div className="flex justify-between items-center gap-2">
          <h5 className="text-[14px] font-semibold text-gray-800 inline-block">
            Recent Transactions
          </h5>
          <Space size="small">
            <span className="text-[12px] inline-block text-gray-600 hover:underline cursor-pointer">
              View all
            </span>
            <ArrowRightOutlined className="text-gray-600" />
          </Space>
        </div>
        <div className="space-y-2">
          {transactionsData.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-center py-2"
            >
              <div className="flex items-center gap-2 space-x-3">
                <Avatar src={item.imgSrc} size="small" />
                <div>
                  <h6 className="text-[12px] font-semibold text-gray-700">
                    {item.name}
                  </h6>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
              <span
                className={`text-[12px] font-semibold ${
                  item.isPositive ? "text-green-500" : "text-red-500"
                }`}
              >
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;