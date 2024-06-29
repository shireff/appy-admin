import React, { memo } from "react";
import { Link } from "react-router-dom";
import { IDashboardLatestSection } from "../../interfaces";

interface DashboardLatestSectionsProps {
  data: IDashboardLatestSection;
}

const DashboardLatestSections: React.FC<DashboardLatestSectionsProps> = memo(
  ({ data }) => {
    return (
      <>
        {/* Latest Bookings */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Bookings</h3>
            <Link className="text-blue-500" to={"/"}>
              see All
            </Link>
          </div>
          <ul className="divide-y divide-gray-200">
            {data.latestBookings.map((booking, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3">
                      {/* Profile picture placeholder */}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {booking.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Booker: ${booking.booker}`}</p>
                      <p className="text-xs text-gray-600">{`Created Date: ${booking.createdDate}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Paid
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Latest Users */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Users</h3>
            <Link className="text-blue-500" to={"/users"}>
              see All
            </Link>
          </div>

          <ul className="divide-y divide-gray-200">
            {data.latestUsers.map((user, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3"></div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {user.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Email: ${user.email}`}</p>
                      <p className="text-xs text-gray-600">{`Phone: ${user.phoneNumber}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Active
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Latest Businesses */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold mb-3">Latest Businesses</h3>
            <Link className="text-blue-500" to={"/"}>
              see All
            </Link>
          </div>
          <ul className="divide-y divide-gray-200">
            {data.latestBusinesses.map((business, index) => (
              <li key={index} className="py-3 hover:bg-gray-100 cursor-pointer">
                <div className="flex items-start justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-gray-200 mr-3">
                      {/* Profile picture placeholder */}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {business.name}
                      </p>
                      <p className="text-xs text-gray-600">{`Owner: ${business.name}`}</p>
                      <p className="text-xs text-gray-600">{`Created Date: ${business.createdOn}`}</p>
                    </div>
                  </div>
                  <div className="text-xs text-green-500 font-semibold">
                    Verified
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </>
    );
  }
);
export default DashboardLatestSections;
