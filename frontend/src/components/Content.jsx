import { useContext } from "react";
import { UserContext } from "../App";
import { Navigate } from "react-router";

const Content = () => {
  const [user] = useContext(UserContext);
  console.log(user);
  if (!user.accessToken) return <Navigate to="/login" />;
  return <div>Content</div>;
};

export default Content;
