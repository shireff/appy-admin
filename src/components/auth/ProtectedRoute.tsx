import React from "react";
import { Navigate } from "react-router-dom";
import { IRouteProps } from "../../interfaces";

const ProtectedRoute = ({
  isAllowed,
  redirectPath,
  children,
  data,
}: IRouteProps) => {
  if (!isAllowed) return <Navigate to={redirectPath} replace state={data} />;
  return children;
};

export default ProtectedRoute;
