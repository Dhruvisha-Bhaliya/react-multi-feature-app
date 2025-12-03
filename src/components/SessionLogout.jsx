import { useNavigate } from "react-router-dom";

function SessionLogout() {
  const navigate = useNavigate();

  const user = sessionStorage.getItem("sessionUser");

  const handleLogout = () => {
    sessionStorage.removeItem("sessionUser");
    navigate("/session-login");
  };
  return (
    <div>
      <h1>Welcome, {user}</h1>
      <h2>Session Logout</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default SessionLogout;
