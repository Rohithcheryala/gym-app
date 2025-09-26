// gymApp/src/components/DashBoard.tsx
import CardStyle from "./CardStyle";
import {
  UserPen,
  ChartNoAxesCombined,
  TriangleAlert,
  MessageCircle,
  Calendar,
  Clock4,
} from "lucide-react";
import { CardContent, Card } from "./ui/card";

const DashBoard = () => {
  return (
    <main className=" min-h-screen w-fit mx-auto flex flex-col gap-8 px-4">
      {/* Basic Cards stats */}
      <div className="flex flex-wrap items-center justify-around gap-7 mt-10">
        <CardStyle
          name="Total Numbers"
          number={12}
          bgColor="bg-blue-50"
          icon={UserPen}
          iconColor="bg-blue-500"
        />
        <CardStyle
          name="Active Mumbers"
          number={23}
          bgColor="bg-green-50"
          icon={ChartNoAxesCombined}
          iconColor="bg-green-500"
        />
        <CardStyle
          name="Overdue Payments"
          number={45}
          bgColor="bg-red-50"
          icon={TriangleAlert}
          iconColor="bg-red-500"
        />
        <CardStyle
          name="Monthly Revenue"
          number={234}
          bgColor="bg-orange-50"
          icon={MessageCircle}
          iconColor="bg-orange-500"
        />
      </div>

      {/* Payment Card-1 */}
      <div className="flex flex-wrap gap-5 min-w-fit">
        <Card className="flex-1 min-h-36 px-2">
          <CardContent className="flex items-center gap-3">
            <Calendar className="text-blue-500 h-5 w-auto items-center" />
            <h2 className="text-lg font-bold">Upcoming Payments</h2>
          </CardContent>
        </Card>

        {/* Payment Card-2 */}
        <Card className="flex-1 min-h-36 px-2">
          <CardContent className="flex items-center gap-3">
            <Clock4 className="text-green-500 h-5 w-auto items-center" />
            <h2 className="text-lg font-bold shrink-0">Recent Activity</h2>
          </CardContent>

          {/* recent payments list */}
          <CardContent className="bg-green-50 flex justify-between px-6 py-2 rounded-lg">
            <div className="flex items-center gap-2">
              <MessageCircle className="text-white bg-green-400 rounded-full h-8 w-auto" />
              <div>
                <h2 className="text-sm">Amit Kumar</h2>
                <p className="text-[12px]">Payment Confirmed - ₹1200</p>
              </div>
            </div>

            <div className="flex items-center">
              <p className="text-[12px]">2hr ago</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Automation Status */}
      <div className="flex flex-wrap items-center justify-evenly px-7 py-5 gap-3 min-w-fit bg-gradient-to-l to-orange-400 from-red-400 rounded-md">
        <h1 className="text-start font-bold text-white text-lg w-full">
          Automation Status
        </h1>

        {/* Automation Status inner Cards */}
        <Card className="flex-1 gap-0 min-w-56 bg-white bg-opacity-20">
          <h2 className="ml-5 text-white font-bold">Next Check</h2>
          <p className="ml-5 text-white">Today at 10:00 AM</p>
        </Card>
        <Card className="flex-1 gap-0 min-w-56 bg-white bg-opacity-20">
          <h2 className="ml-5 text-white font-bold">Messages Sent Today</h2>
          <p className="ml-5 text-white">2 Reminders</p>
        </Card>
        <Card className="flex-1 gap-0 min-w-56 bg-white bg-opacity-20">
          <h2 className="ml-5 text-white font-bold">System Status</h2>
          <p className="ml-5 text-white">Active & Running</p>
        </Card>
      </div>
    </main>
  );
};

export default DashBoard;
