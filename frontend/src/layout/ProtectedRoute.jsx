import { useContext } from "react";
import { UserContext } from "../App";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const [user] = useContext(UserContext);
  return user.accessToken !== undefined ? (
    children
  ) : (
    <Navigate to="/login" replace />
  );
};

export default ProtectedRoute;
