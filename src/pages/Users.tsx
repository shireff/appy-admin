import React, { useEffect, useState } from "react";
import axiosInstance from "./../config/axios.config";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "../hooks/useGetCookie";
import UserCard from "../components/ui/UserCard";
import { IUser } from "./../interfaces/index";
import Skeleton from "@mui/material/Skeleton";

const Users = () => {
  const [users, setUsers] = useState<IUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const accessToken = getCookie("accessToken");
        const { status, data } = await axiosInstance.get(`${API.USERS}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        console.log(data);
        if (status === 200) {
          setUsers(data.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const skeletonCount = users.length || 15;

  return (
    <>
      <div className="flex items-center justify-between my-4">
        <div className="text-lg font-bold">List of users</div>
        <div className="text-lg font-bold">
          Razem: <h2 className="text-[#f2751a]">{users.length}</h2>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading
          ? [...Array(skeletonCount)].map((_, index) => (
              <div
                key={index}
                className="flex items-center mb-4 p-4 border border-gray-300 rounded-lg"
              >
                <Skeleton variant="circular" width={40} height={40} />
                <div className="flex flex-col justify-between w-full ml-4">
                  <Skeleton variant="text" width="60%" />
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="40%" />
                </div>
              </div>
            ))
          : users.map((user) => <UserCard key={user._id} user={user} />)}
      </div>
    </>
  );
};

export default Users;
