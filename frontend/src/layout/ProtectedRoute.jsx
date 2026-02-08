import { useContext } from "react";
import { UserContext } from "../App";
import { Navigate } from "react-router";

const ProtectedRoute = ({ children }) => {
  const [user] = useContext(UserContext);
  console.log(user);
  return user.accessToken !== "" ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
