
import { useState } from "react";
import { useContext } from "react";
import { userContext } from "../App";
import {useNavigate} from "react-router-dom";
export const Login = () => {
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let { setToken } = useContext(userContext);
  let navigate = useNavigate();
  let [errMsg, setErrMsg] = useState("");
  
  let doLogin = () => {
    let data = { email, password };
    fetch("http://localhost:3000/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Login failed");
        return response.json();
      })
      .then((data) => {
        console.log(data);
        setToken(data.token); // Store the token in context
        navigate("/profile"); // Navigate to all users page on successful login
        setErrMsg(""); // Clear any previous error message
      })
      .catch((error) => {
        console.log('Error:', error);
        setToken(""); // Clear the token on login failure
        setErrMsg("Invalid email or password"); // Set error message
      });
  };
  return (
    <>
      <h1>Login Component</h1>
      {errMsg && <div class="alert alert-danger">{errMsg}</div>}
      <div>Email</div>
      <div>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div>Password</div>
      <div>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <div>
        <input type="button" value="Login" onClick={doLogin} />
      </div>
    </>
  );
};
