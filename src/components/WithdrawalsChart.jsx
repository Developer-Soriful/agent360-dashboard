import React from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { name: "Jan", thisYear: 12000000, lastYear: 15000000 },
  { name: "Feb", thisYear: 10000000, lastYear: 18000000 },
  { name: "Mar", thisYear: 18256598, lastYear: 20000000 },
  { name: "Apr", thisYear: 15000000, lastYear: 16000000 },
  { name: "May", thisYear: 17000000, lastYear: 19000000 },
  { name: "Jun", thisYear: 20000000, lastYear: 21000000 },
  { name: "Jul", thisYear: 22000000, lastYear: 20000000 },
];

const WithdrawalsChart = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-8 justify-between items-center mb-4">
          <LeftOutlined />
          <h3 className="text-lg font-semibold">Total withdrawals</h3>
          <RightOutlined />
        </div>
        <div className="text-right text-xl font-bold text-gray-700 mb-4">
          NGN 3245433
        </div>
      </div>
      <div className="flex items-center space-x-4 mb-4">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-3 h-3 rounded-full bg-red-500"></span>
          <span className="text-sm text-gray-600">This year</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="inline-block w-3 h-3 rounded-full bg-gray-300"></span>
          <span className="text-sm text-gray-600">Last year</span>
        </div>
      </div>
      <div className="h-55 w-full">
        {" "}
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            width={500}
            height={300}
            data={data}
            margin={{ top: 10, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis
              tickFormatter={(value) =>
                value > 999999 ? `${(value / 1000000).toFixed(0)}M` : value
              }
              tick={{ fontSize: 10 }}
            />
            <Tooltip
              formatter={(value) =>
                value > 999999
                  ? `${value.toLocaleString("en-US", {
                      maximumFractionDigits: 2,
                    })}`
                  : value
              }
            />
            <Line
              type="monotone"
              dataKey="thisYear"
              stroke="#f44336"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="lastYear"
              stroke="#d3d3d3"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WithdrawalsChart;
