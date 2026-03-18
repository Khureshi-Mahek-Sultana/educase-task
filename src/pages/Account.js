import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

export default function Account() {
  const navigate = useNavigate();

  return (
    <div className="inner-container">
      <h3>Account Settings</h3>

      <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          style={{ borderRadius: "50%", marginRight: "15px", width: "60px", height: "60px" }}
        />
        <div>
          <h4 style={{ margin: 0 }}>Marry Doe</h4>
          <p style={{ margin: 0, color: "#666" }}>marry@gmail.com</p>
        </div>
      </div>

      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. 
        Quisquam est unde, tempore accusamus ad possimus!
      </p>

      <Button 
        text="Back to Welcome" 
        onClick={() => navigate("/")} 
      />
    </div>
  );
}
