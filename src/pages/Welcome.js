import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="inner-container">
      <h2>Welcome to PopX</h2>
      <p>Lorem ipsum dolor sit amet...</p>

      <Button text="Create Account" onClick={() => navigate("/register")} />
      <Button text="Already Registered? Login" onClick={() => navigate("/login")} />
      {/* <Button text="Go to Account" onClick={() => navigate("/account")} /> */}
    </div>
  );
}