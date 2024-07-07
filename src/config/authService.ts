import axios from "axios";
import jwt_decode from "jwt-decode";
import moment from "moment";
import { API } from "../endpoints/EndPoints";
import { getCookie } from "./../hooks/useGetCookie";
import { setCookie } from "./../hooks/useSetCookie";
import { deleteCookie } from "./../hooks/useDeleteCookie";

interface TokenParams {
  newAccessToken: string | null;
  newRefreshToken: string | null;
}

interface DecodedToken {
  exp: number;
}

interface ILoginData {
  data: {
    accessToken: string;
    refreshToken: string;
  };
}

const guestAxios = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
});

const decodeToken = (token: string) => {
  try {
    return jwt_decode(token);
  } catch (e) {
    return null;
  }
};

const setToken = ({ newAccessToken, newRefreshToken }: TokenParams) => {
  if (!newAccessToken) {
    deleteCookie("ADMIN_ACCESS_TOKEN");
  }
  if (!newRefreshToken) {
    deleteCookie("ADMIN_REFRESH_TOKEN");
  }

  setCookie("ADMIN_ACCESS_TOKEN", newAccessToken);
  setCookie("ADMIN_REFRESH_TOKEN", newRefreshToken);
};

const getLocalAccessToken = (): string | null => {
  const token = getCookie("ADMIN_ACCESS_TOKEN");
  return token ?? null;
};

const getToken = async (): Promise<string | null> => {
  const token = getLocalAccessToken();
  if (token && !hasExpired(token)) {
    return token;
  }
  return await refreshToken();
};

const hasExpired = (token: string | undefined): boolean => {
  if (!token) {
    return false;
  }
  const decodedToken = jwt_decode<DecodedToken>(token);

  if (!decodedToken?.exp) {
    return true;
  }

  const now = moment();
  const expiryDate = moment.unix(decodedToken.exp);

  return expiryDate.isSameOrBefore(now, "minute");
};

const refreshToken = async (): Promise<string | null> => {
  const refreshToken = getCookie("ADMIN_REFRESH_TOKEN");
  if (!hasExpired(refreshToken)) {
    return refreshToken ?? null;
  }

  try {
    const { data } = await guestAxios.post(API.REFRESH_TOKEN, {
      refreshToken,
    });
    const loginData = data as ILoginData;

    setToken({
      newAccessToken: loginData.data.accessToken,
      newRefreshToken: loginData.data.refreshToken,
    });

    return loginData.data.accessToken;
  } catch (e) {
    logout();
    return null;
  }
};

const logout = () => {
  setToken({ newAccessToken: "", newRefreshToken: "" });
  deleteCookie("ADMIN_REFRESH_TOKEN");
  deleteCookie("ADMIN_ACCESS_TOKEN");
  window.location.reload();
};

const login = async (obj: unknown) => {
  const { data } = await guestAxios.post(API.SIGN_IN, obj);
  const loginData = data as ILoginData;
  if (data?.data) {
    setToken({
      newAccessToken: loginData.data.accessToken,
      newRefreshToken: loginData.data.refreshToken,
    });
  }
  return data;
};
const token = import.meta.env.VITE_VERCEL_SECRET;

export default {
  decodeToken,
  setToken,
  hasExpired,
  refreshToken,
  logout,
  login,
  getToken,
  token
};
