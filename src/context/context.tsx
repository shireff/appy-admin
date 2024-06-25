/* eslint-disable @typescript-eslint/no-empty-function */
import { createContext, useState, ReactNode, useEffect } from "react";
import authService from "./../config/authService";
import { getCookie } from "./../hooks/useGetCookie";
import { setCookie } from "./../hooks/useSetCookie";
import { deleteCookie } from "./../hooks/useDeleteCookie";
import { toast } from "react-hot-toast";
interface AuthContextType {
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  loggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
  login: (
    credentials: { email: string; password: string },
    navigate: (path: string) => void
  ) => Promise<void>;
  logout: (navigate: (path: string) => void) => void;
  userName: string | null;
  setUserName: (status: string) => void;
  refreshToken: string | null;
  setRefreshToken: (token: string | null) => void;
  refreshAccessToken: () => Promise<void>;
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
  refreshToken: null,
  setRefreshToken: () => {},
  refreshAccessToken: async () => {},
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

  const login = async (
    credentials: { email: string; password: string },
    navigate: (path: string) => void
  ) => {
    try {
      const userData = await authService.login(credentials);
      if (userData.data) {
        setAccessToken(userData.data.accessToken);
        setRefreshToken(userData.data.refreshToken);
        setLoggedIn(true);
        setUserName(userData.data.name);
        setCookie("accessToken", userData.data.accessToken);
        setCookie("refreshToken", userData.data.refreshToken);
        setCookie("userName", userData.data.name);
        navigate("/");
      } else {
        toast.error("Login failed");
        throw new Error("Login failed");
      }
    } catch (error) {
      console.log("Login error:", error);
      throw error;
    }
  };

  const refreshAccessToken = async () => {
    try {
      const newAccessToken = await authService.refreshToken();
      if (newAccessToken) {
        setAccessToken(newAccessToken);
        setCookie("accessToken", newAccessToken);
        setLoggedIn(true);
      }
    } catch (error) {
      console.error("Error refreshing access token:", error);
      logout(() => {});
    }
  };

  useEffect(() => {
    const savedAccessToken = getCookie("accessToken");
    const savedRefreshToken = getCookie("refreshToken");
    const savedUserName = getCookie("userName");

    if (savedAccessToken && savedRefreshToken && savedUserName) {
      setAccessToken(savedAccessToken);
      setRefreshToken(savedRefreshToken);
      setUserName(savedUserName);
      setLoggedIn(true);
    }
  }, []);

  const logout = (navigate: (path: string) => void) => {
    authService.logout();
    setAccessToken(null);
    setRefreshToken(null);
    setLoggedIn(false);
    setUserName("");
    deleteCookie("accessToken");
    deleteCookie("refreshToken");
    deleteCookie("userName");
    navigate("/login");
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
        refreshToken,
        setRefreshToken,
        refreshAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
