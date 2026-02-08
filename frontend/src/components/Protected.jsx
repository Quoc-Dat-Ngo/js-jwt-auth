import { useContext, useEffect, useState } from "react";
import { UserContext } from "../App";

const Protected = () => {
  const [user] = useContext(UserContext);
  const [content, setContent] = useState("");

  useEffect(() => {
    async function protectedDataChecker() {
      const result = await (
        await fetch("http://localhost:4000/protected", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${user.accessToken}`,
          },
        })
      ).json();

      if (result.data) setContent(result.data);
      else setContent("You need to log in first");
    }

    protectedDataChecker();
  }, []);

  return <div>{content}</div>;
};

export default Protected;
