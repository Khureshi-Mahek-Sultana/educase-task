import { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../components/InputField";
import Button from "../components/Button";

export default function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: false
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "radio" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email || !formData.password) {
      return alert("Please fill required fields");
    }

    setLoading(true);
    // Simulate API
    setTimeout(() => {
      setLoading(false);
      navigate("/account");
    }, 1000);
  };

  return (
    <div className="inner-container">
      <form onSubmit={handleSubmit}>
        <h2>Create your PopX account</h2>

        <InputField 
          label="Full Name*" 
          placeholder="Marry Doe" 
          value={formData.fullName}
          onChange={handleChange}
          name="fullName"
          required 
        />
        <InputField 
          label="Phone number*" 
          type="tel"
          placeholder="Enter number" 
          value={formData.phone}
          onChange={handleChange}
          name="phone"
          required 
        />
        <InputField 
          label="Email address*" 
          type="email"
          placeholder="Enter email" 
          value={formData.email}
          onChange={handleChange}
          name="email"
          required 
        />
        <InputField 
          label="Password*" 
          type="password" 
          placeholder="Enter password" 
          value={formData.password}
          onChange={handleChange}
          name="password"
          required 
        />
        <InputField 
          label="Company name" 
          placeholder="Company" 
          value={formData.company}
          onChange={handleChange}
          name="company"
        />

        <div style={{ margin: "20px 0" }}>
          <p style={{ marginBottom: "10px" }}>Are you an Agency?</p>
          <label style={{ display: "block", marginBottom: "5px" }}>
            <input 
              type="radio" 
              name="isAgency" 
              checked={formData.isAgency === true}
              onChange={handleChange}
            /> Yes
          </label>
          <label style={{ display: "block" }}>
            <input 
              type="radio" 
              name="isAgency" 
              checked={formData.isAgency === false}
              onChange={handleChange}
            /> No
          </label>
        </div>

        <Button 
          text={loading ? "Creating..." : "Create Account"} 
          type="submit"
          disabled={loading} 
        />
      </form>
    </div>
  );
}
