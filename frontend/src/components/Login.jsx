import { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router";
import { UserContext } from "../App";

const Login = () => {
  const [user, setUser] = useContext(UserContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSumitForm = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:4000/login", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const result = await response.json();
    if (result.token) {
      setUser({
        accessToken: result.token,
      });
      navigate("/", { replace: true });
    } else {
      console.log(result.err);
    }
  };

  useEffect(() => {
    console.log(user);
  }, [user]);

  const handleChangeField = (e) => {
    if (e.currentTarget.name === "email") {
      setEmail(e.currentTarget.value);
    } else {
      setPassword(e.currentTarget.value);
    }
  };

  return (
    <div className="login-wrapper">
      <form onSubmit={(e) => handleSumitForm(e)}>
        <h2>Login</h2>
        <div className="login-input">
          <input
            value={email}
            onChange={(e) => handleChangeField(e)}
            type="text"
            name="email"
            placeholder="abc@gmail.com"
            autoComplete="email"
            required
          />
          <input
            value={password}
            onChange={(e) => handleChangeField(e)}
            type="text"
            name="password"
            placeholder="password"
            autoComplete="current-password"
          />
          <button type="submit">Log In</button>
        </div>
      </form>
    </div>
  );
};

export default Login;
