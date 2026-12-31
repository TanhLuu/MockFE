// src/routes/PrivateRoute.tsx
import React from "react";
import { Navigate } from "react-router-dom";
import { decodeToken } from "../utils/jwtHelper";

interface PrivateRouteProps {
  children: React.ReactNode;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  // Only keeps signed-out visitors away; the API decides what each user may do.
  const token = localStorage.getItem("accessToken");
  return token && decodeToken(token) ? (
    <>{children}</>
  ) : (
    <Navigate to="/login" replace />
  );
};

export default PrivateRoute;
