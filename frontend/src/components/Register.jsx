import { useState } from "react";
import { replace, useNavigate } from "react-router";

const Register = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSumitForm = async (e) => {
    e.preventDefault();
    const response = await fetch("http://localhost:4000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const result = await response.json();
    if (result.success) {
      navigate("/");
    } else {
      console.log(result.err);
    }
  };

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
        <h2>Register</h2>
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
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
};

export default Register;
