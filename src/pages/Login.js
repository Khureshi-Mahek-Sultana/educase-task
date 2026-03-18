import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Please fill all fields");

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      navigate("/account");
    }, 1000);
  };

  return (
    <div className="inner-container">
      <form onSubmit={handleSubmit}>
        <h2>Signin to your PopX account</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

        <InputField 
          label="Email Address*" 
          type="email" 
          placeholder="Enter email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required 
        />
        <InputField 
          label="Password*" 
          type="password" 
          placeholder="Enter password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required 
        />

        <Button 
          text={loading ? "Signing in..." : "Login"} 
          type="submit"
          disabled={loading || !email || !password} 
        />
      </form>
    </div>
  );
}
