/* eslint-disable @typescript-eslint/no-empty-function */
import { createContext, useState, ReactNode, useEffect } from "react";
import axiosInstance from "../config/axios.config";
import { API } from "../endpoints/EndPoints";

interface AuthContextType {
  accessToken: string | null | boolean;
  setAccessToken: (token: string | null) => void;
  loggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  logout: () => void;
  userName: string | null;
  setUserName: (status: string) => void;
}

const defaultAuthContext: AuthContextType = {
  accessToken: null,
  setAccessToken: () => {},
  loggedIn: false,
  setLoggedIn: () => {},
  login: async () => {},
  logout: () => {},
  userName: null,
  setUserName: () => {},
};

interface IProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextType>(defaultAuthContext);

export const AuthProvider = ({ children }: IProps) => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loggedIn, setLoggedIn] = useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>("");

  const getCookie = (name: string) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop()?.split(";").shift();
  };

  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const accessTokenCookie = getCookie("accessToken");
        if (accessTokenCookie) {
          setAccessToken(accessTokenCookie);
          setLoggedIn(true);
        }
      } catch (error) {
        console.error("Error checking user session:", error);
      }
    };

    checkUserSession();
  }, [refreshToken]);

  const login = async (credentials: { email: string; password: string }) => {
    try {
      const { status, data: userData } = await axiosInstance.post(
        `${API.SIGN_IN}`,
        credentials
      );

      if (status === 201 && userData.success) {
        document.cookie = `accessToken=${userData.data.accessToken}; path=/;`;
        document.cookie = `refreshToken=${userData.data.refreshToken}; path=/;`;
        setAccessToken(userData.data);
        setRefreshToken(userData.data.refreshToken);
        setLoggedIn(true);
        localStorage.setItem("userName", JSON.stringify(userData.data.name));
        setUserName(userData.data.name);
      } else {
        throw new Error("Login failed");
      }
    } catch (error) {
      console.log("Login error");
      throw error;
    }
  };

  const logout = () => {
    try {
      document.cookie =
        "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie =
        "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      setRefreshToken(null);
      setUserName("");
      localStorage.removeItem("userName");
    } catch (error) {
      console.log(error);
    }
    setAccessToken(null);
    setLoggedIn(false);
  };

  return (
    <AuthContext.Provider
      value={{
        accessToken,
        setAccessToken,
        logout,
        loggedIn,
        setLoggedIn,
        login,
        userName,
        setUserName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
