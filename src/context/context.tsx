// /* eslint-disable @typescript-eslint/no-empty-function */
// import { createContext, useState, ReactNode, useEffect } from "react";
// import axiosInstance from "../config/axios.config";
// import { API } from "../endpoints/EndPoints";
// import { getCookie } from "./../hooks/useGetCookie";
// import { setCookie } from "./../hooks/useSetCookie";
// import { deleteCookie } from "./../hooks/useDeleteCookie";

// interface AuthContextType {
//   accessToken: string | null | boolean;
//   setAccessToken: (token: string | null) => void;
//   loggedIn: boolean;
//   setLoggedIn: (status: boolean) => void;
//   login: (credentials: { email: string; password: string }) => Promise<void>;
//   logout: () => void;
//   userName: string | null;
//   setUserName: (status: string) => void;
//   refreshToken: string | null;
//   setRefreshToken: (token: string | null) => void;
//   refreshAccessToken: () => Promise<void>;
// }

// const defaultAuthContext: AuthContextType = {
//   accessToken: null,
//   setAccessToken: () => {},
//   loggedIn: false,
//   setLoggedIn: () => {},
//   login: async () => {},
//   logout: () => {},
//   userName: null,
//   setUserName: () => {},
//   refreshToken: null,
//   setRefreshToken: () => {},
//   refreshAccessToken: async () => {},
// };

// interface IProps {
//   children: ReactNode;
// }

// export const AuthContext = createContext<AuthContextType>(defaultAuthContext);

// export const AuthProvider = ({ children }: IProps) => {
//   const [accessToken, setAccessToken] = useState<string | null>(null);
//   const [refreshToken, setRefreshToken] = useState<string | null>(null);
//   const [loggedIn, setLoggedIn] = useState<boolean>(false);
//   const [userName, setUserName] = useState<string | null>("");

//   const login = async (credentials: { email: string; password: string }) => {
//     try {
//       const { status, data: userData } = await axiosInstance.post(
//         `${API.SIGN_IN}`,
//         credentials
//       );

//       if (status === 201 && userData.success) {
//         setCookie("accessToken", userData.data.accessToken);
//         setCookie("refreshToken", userData.data.refreshToken);
//         setAccessToken(userData.data.accessToken);
//         setRefreshToken(userData.data.refreshToken);
//         setLoggedIn(true);
//         setUserName(userData.data.name);
//       } else {
//         throw new Error("Login failed");
//       }
//     } catch (error) {
//       console.log("Login error");
//       throw error;
//     }
//   };

//   const refreshAccessToken = async () => {
//     try {
//       const refreshTokenCookie = getCookie("refreshToken");
//       if (refreshTokenCookie) {
//         const { data } = await axiosInstance.post(`${API.REFRESH_TOKEN}`, {
//           token: refreshTokenCookie,
//         });
//         setCookie("accessToken", data.accessToken);
//         setAccessToken(data.accessToken);
//         setLoggedIn(true);
//       }
//     } catch (error) {
//       console.error("Error refreshing access token:", error);
//       logout();
//     }
//   };

//   useEffect(() => {
//     const checkUserSession = async () => {
//       try {
//         const accessTokenCookie = getCookie("accessToken");
//         if (accessTokenCookie) {
//           setAccessToken(accessTokenCookie);
//           setLoggedIn(true);
//         } else {
//           await refreshAccessToken();
//         }
//       } catch (error) {
//         console.error("Error checking user session:", error);
//       }
//     };

//     checkUserSession();
//   }, [refreshToken]);

//   const logout = () => {
//     try {
//       deleteCookie("accessToken");
//       deleteCookie("refreshToken");
//       setRefreshToken(null);
//       setUserName("");
//     } catch (error) {
//       console.log(error);
//     }
//     setAccessToken(null);
//     setLoggedIn(false);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         accessToken,
//         setAccessToken,
//         logout,
//         loggedIn,
//         setLoggedIn,
//         login,
//         userName,
//         setUserName,
//         refreshToken,
//         setRefreshToken,
//         refreshAccessToken,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

/* eslint-disable @typescript-eslint/no-empty-function */
import { createContext, useState, ReactNode, useEffect } from "react";
import authService from "./../config/authService";
import { getCookie } from "./../hooks/useGetCookie";
import { setCookie } from "./../hooks/useSetCookie";
import { deleteCookie } from "./../hooks/useDeleteCookie";

interface AuthContextType {
  accessToken: string | null | boolean;
  setAccessToken: (token: string | null) => void;
  loggedIn: boolean;
  setLoggedIn: (status: boolean) => void;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  logout: () => void;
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

  const login = async (credentials: { email: string; password: string }) => {
    try {
      const userData = await authService.login(credentials);

      if (userData.success) {
        setCookie("accessToken", userData.data.accessToken);
        setCookie("refreshToken", userData.data.refreshToken);
        setAccessToken(userData.data.accessToken);
        setRefreshToken(userData.data.refreshToken);
        setLoggedIn(true);
        setUserName(userData.data.name);
        localStorage.setItem("userName", JSON.stringify(userData.data.name));
      } else {
        throw new Error("Login failed");
      }
    } catch (error) {
      console.log("Login error");
      throw error;
    }
  };

  const refreshAccessToken = async () => {
    try {
      const refreshTokenCookie = getCookie("refreshToken");
      if (refreshTokenCookie) {
        const newAccessToken = await authService.refreshToken();
        setCookie("accessToken", newAccessToken);
        setAccessToken(newAccessToken);
        setLoggedIn(true);
      }
    } catch (error) {
      console.error("Error refreshing access token:", error);
      logout();
    }
  };

  useEffect(() => {
    const checkUserSession = async () => {
      try {
        const accessTokenCookie = getCookie("accessToken");
        if (accessTokenCookie) {
          setAccessToken(accessTokenCookie);
          setLoggedIn(true);
        } else {
          await refreshAccessToken();
        }
      } catch (error) {
        console.error("Error checking user session:", error);
      }
    };

    checkUserSession();
  }, [refreshToken]);

  const logout = () => {
    try {
      authService.logout();
      deleteCookie("accessToken");
      deleteCookie("refreshToken");
      setRefreshToken(null);
      setUserName("");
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
        refreshToken,
        setRefreshToken,
        refreshAccessToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
