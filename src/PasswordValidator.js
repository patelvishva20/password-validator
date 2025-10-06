import React, { useState } from "react";

const PasswordValidator = () => {
  const [password, setPassword] = useState("");
  const [strength, setStrength] = useState("");

  const checkStrength = (value) => {
    let score = 0;

    if (value.length >= 6) score++;
    if (value.length >= 10) score++;
    if (/[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++; // special character

    switch (score) {
      case 0:
      case 1:
        return "Weak";
      case 2:
        return "Good";
      case 3:
        return "Very Good";
      case 4:
        return "Strong";
      case 5:
        return "Excellent";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setStrength(checkStrength(value));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Password Validator</h2>
      <input
        type="password"
        placeholder="Enter your password"
        value={password}
        onChange={handleChange}
        style={{
          padding: "10px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <p>
        Strength:{" "}
        <span
          style={{
            fontWeight: "bold",
            color:
              strength === "Weak"
                ? "red"
                : strength === "Good"
                ? "orange"
                : strength === "Very Good"
                ? "blue"
                : strength === "Strong"
                ? "green"
                : strength === "Excellent"
                ? "darkgreen"
                : "black",
          }}
        >
          {strength}
        </span>
      </p>
    </div>
  );
};

export default PasswordValidator;
