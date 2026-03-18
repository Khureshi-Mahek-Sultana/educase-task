export default function InputField({ label, type = "text", placeholder, value, onChange, required = false, name }) {
  const inputId = `input-${label.replace(/\s+/g, '-').toLowerCase()}`;
  return (
    <div style={{ marginBottom: "15px" }}>
      <label htmlFor={inputId} style={{ fontSize: "12px", color: "#6c2bd9", display: "block", marginBottom: "5px" }}>
        {label}{required}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value || ""}
        onChange={onChange}
        required={required}
        style={{
          maxWidth: "300px",
          width: "100%",
          margin: "0 auto",
          display: "block",
          padding: "10px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          boxSizing: "border-box",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}
      />
    </div>
  );
}
