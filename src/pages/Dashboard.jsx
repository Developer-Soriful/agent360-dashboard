import {
  Typography,
  Card,
  Tabs,
  Row,
  Col,
  DatePicker,
  notification,
  Button,
} from "antd";
import { useState } from "react";
import {
  ArrowUpOutlined,
  ArrowDownOutlined,
  MenuUnfoldOutlined,
} from "@ant-design/icons";
import { IoIosArrowDown, IoMdNotificationsOutline } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import WithdrawalsChart from "../components/WithdrawalsChart";
import { UserOutlined } from "@ant-design/icons";
import NotificationPanel from "../components/NotificationPanel";
import { GoDotFill } from "react-icons/go";
import NotificationPanelMobile from "../components/NotificationPanelMobile";

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

const Dashboard = () => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Credio13");
  const handleNotification = () => {
    setIsNotificationOpen(!isNotificationOpen);
  };
  console.log(isNotificationOpen);

  const tabItems = [
    "Credio1",
    "Credio2",
    "Credio3",
    "Credio4",
    "Credio5",
    "Credio6",
    "Credio7",
    "Credio8",
  ];
  const cardData = [
    "Total Balance",
    "Total Deposits",
    "Total Withdrawal",
    "Total advance",
    "Total Disbursement",
    "First income",
    "Active Advance",
    "Pump in/Pump Out",
  ];

  const renderCard = (title) => (
    <div key={title} className="bg-white p-3  rounded-md shadow-sm">
      <Text style={{ fontSize: 13, color: "#555" }}>{title}</Text>
      <Title level={4} style={{ marginTop: 4 }}>
        NGN 3,245,433
      </Title>
      <Text type="success" className="">
        <ArrowUpOutlined /> +5%
      </Text>
    </div>
  );
  const [api, contextHolder] = notification.useNotification();
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  // this is for notification part
  const openNotification = () => {
    api.open({
      message: (
        <div className="flex justify-between items-center font-bold">
          <p>High Advance Alert</p>
          <p>
            {hours}:{minutes}
          </p>
        </div>
      ),
      description: (
        <div className="flex justify-between items-center ">
          <GoDotFill color="red" size={30} />
          <h1 className="ml-3">
            An unusually high advance has been requested, exceeding the system
            threshold.
          </h1>
        </div>
      ),
      duration: 0,
    });
  };
  return (
    <>
      {contextHolder}
      <div className="bg-[#f4f4f4] px-4">
        {/* Top Section */}
        <div className="bg-white h-full px-4 ">
          <div className="flex justify-between gap-4 items-center py-4">
            <div
              className="lg:hidden cursor-pointer"
              onClick={handleNotification}
            >
              <NotificationPanelMobile />
            </div>
            <div className="hidden lg:block">
              <Title level={4} className="px-[22px] ">
                Hi, welcome Roberta!
              </Title>
            </div>
            <div className="flex items-center justify-around gap-[84px]">
              <RangePicker />
              <div className="flex gap-1 text-[28px] *:cursor-pointer *:hover:shadow-xl *:rounded-full ">
                <span type="primary" onClick={openNotification}>
                  <IoMdNotificationsOutline />
                </span>
                <IoSettingsOutline />
                <IoIosArrowDown />
              </div>
            </div>
          </div>

          {/* Tabs for agents */}
          {/*   */}
          <Tabs
            activeKey={activeTab}
            onChange={(key) => setActiveTab(key)}
            animated={false}
            className="my-custom-tabs"
            items={tabItems.map((key) => {
              const isActive = key === activeTab;
              return {
                key: key,
                label: (
                  <div
                    className={` relative shadow-2xl
                  flex items-center gap-4 pl-6 pr-2  py-2 rounded-full cursor-pointer transition-colors duration-300
                  ${
                    isActive
                      ? "bg-[#b12130] text-white shadow-md"
                      : "bg-white text-gray-500 "
                  }
                  ${
                    !isActive &&
                    "hover:bg-[#b12130] hover:text-white hover:border-transparent"
                  }
                `}
                  >
                    <UserOutlined
                      className={`text-2xl p-2 absolute rounded-full -left-5 bg-white  ${
                        isActive
                          ? "bg-[#b12130] text-white shadow-md"
                          : "bg-white text-gray-500 "
                      }
                  ${
                    !isActive &&
                    "hover:bg-[#b12130] hover:text-white hover:border-transparent"
                  } `}
                    />
                    <span className="whitespace-nowrap">{key}</span>
                  </div>
                ),
              };
            })}
          />
        </div>
        <div className="flex flex-col lg:flex-row mt-4">
          <div>
            {/* Cards Grid */}
            <Row gutter={[6, 6]}>
              {cardData.map((title) => (
                <Col xs={24} sm={12} md={8} lg={6} key={title}>
                  {renderCard(title)}
                </Col>
              ))}
            </Row>
            <div className="flex flex-col lg:flex-row mt-2 gap-4">
              <div className="w-full lg:w-3/4 bg-white rounded-lg ">
                <WithdrawalsChart />
              </div>
              <div className="flex flex-col gap-4 w-full lg:w-1/4">
                <div className=" flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6 h-full">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 text-sm">
                      Active Agent / day
                    </span>
                    <UserOutlined className="text-gray-400 text-lg" />
                  </div>

                  <div className="text-3xl font-bold text-gray-800 mt-4 mb-4">
                    3,245,433
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">-4%</span>
                    <div>
                      <img src="/arrow.png" alt="" />
                    </div>
                    <span className="text-gray-500 text-sm">
                      from last month
                    </span>
                  </div>
                </div>
                <div className=" flex flex-col justify-center items-center bg-white rounded-lg shadow-md p-6 h-full ">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-gray-600 text-sm">
                      Active Agent / day
                    </span>
                    <UserOutlined className="text-gray-400 text-lg" />
                  </div>

                  <div className="text-3xl font-bold text-gray-800 mt-4 mb-4">
                    3,245,433
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold">-4%</span>
                    <div>
                      <img src="/arrow.png" alt="" />
                    </div>{" "}
                    <span className="text-gray-500 text-sm">
                      from last month
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="p-0 lg:pl-4">
            <NotificationPanel />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
