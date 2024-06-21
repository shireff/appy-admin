import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../config/axios.config";
import { AxiosRequestConfig } from "axios";

interface IAuthQuery {
  queryKey: string[];
  url: string;
  isUpdate?: string;
  config?: AxiosRequestConfig;
}

const useAuthQuery = ({ queryKey, isUpdate, url, config }: IAuthQuery) => {
  return useQuery({
    queryKey: [queryKey, isUpdate],

    queryFn: async () => {
      const { data } = await axiosInstance.get(url, config);
      // console.log(data);
      return data.data;
    },
  });
};

export default useAuthQuery;
