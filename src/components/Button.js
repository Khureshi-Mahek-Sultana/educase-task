export default function Button({ text, onClick, disabled = false, type = "button" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        maxWidth: "300px",
        width: "100%",
        margin: "15px auto 0",
        display: "block",
        padding: "12px",
        background: disabled ? "#ccc" : "#6c2bd9",
        color: "white",
        border: "none",
        borderRadius: "6px",
        cursor: disabled ? "not-allowed" : "pointer",
        fontSize: "16px",
        opacity: disabled ? 0.6 : 1,
        transition: "opacity 0.2s",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}
      onMouseEnter={(e) => !disabled && (e.target.style.opacity = "0.9")}
      onMouseLeave={(e) => !disabled && (e.target.style.opacity = "1")}
    >
      {text}
    </button>
  );
}
