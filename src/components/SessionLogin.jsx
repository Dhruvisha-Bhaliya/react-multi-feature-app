import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SessionLogin() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();

  const handlelogin = () => {
    if (email !== "abc@123" || pass !== "pass") {
      alert("Invalid email or password");
      return;
    }

    sessionStorage.setItem("sessionUser", email);
    navigate("/session-logout");
  };

  return (
    <div>
      <h2>Session Login</h2>
      <input placeholder="email" onChange={(e) => setEmail(e.target.value)} />
      <br />
      <br />

      <input placeholder="password" onChange={(e) => setPass(e.target.value)} />
      <br />
      <br />

      <button onClick={handlelogin}>Login</button>
    </div>
  );
}

export default SessionLogin;
