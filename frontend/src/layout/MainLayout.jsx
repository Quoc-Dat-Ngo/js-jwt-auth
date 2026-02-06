import React, { useContext } from "react";
import { Outlet, useNavigate } from "react-router";
import Navigation from "../components/Navigation";
import { UserContext } from "../App";

const MainLayout = () => {
  const navigate = useNavigate();
  const [_user, setUser] = useContext(UserContext);
  const logOutCallBack = async () => {
    const result = await (
      await fetch("http://localhost:4000/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      })
    ).json();
    console.log(result.message);
    setUser({});
    navigate("/", { replace: true });
  };

  return (
    <>
      <Navigation logOutCallBack={logOutCallBack} />

      <div className="Content">
        <Outlet />
      </div>
    </>
  );
};

export default MainLayout;
