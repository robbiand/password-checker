import { useState } from "react"
import { validatePassword } from "../lib/passwordValidator"

export default function App() {
  const [password, setPassword] = useState("")
  const [result, setResult] = useState<{ valid: boolean; errors: string[] } | null>(null)

  const handleValidate = () => {
    setResult(validatePassword(password));
  };

  return (
    <div style={{
      width: "100%",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100vh",
      fontFamily: "sans-serif",
      background: "#f5f7fa"
    }}>
      <div style={{
        width: "100%",
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        maxWidth: "480px",
        textAlign: "center",
      }}>
        <h2>Password Validator Demo</h2>
        <div style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          gap: "8px"
        }}>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              padding: "8px",
              width: "80%",
              border: "1px #4DD0E1 solid",
              borderRadius: "4px"
            }}
          />
          <button
            onClick={ handleValidate }
            style={{
              width: "20%",
              padding: "8px 16px",
              backgroundColor: "#4DD0E1",
              border: "1px #4DD0E1 solid",
              borderRadius: "4px",
              color: "white"
            }}
          >
            Validate
          </button>
        </div>
        {result && (
          <div
            style={{
              marginTop: 10,
              textAlign: "left",
              marginLeft: "-22px",
              fontSize: "14px",
              maxWidth: ""
            }}
          >
            {result.valid ? (
              <p style={{ color: "green" }}>✅ Password is valid!</p>
            ) : (
              <ul style={{ color: "red" }}>
                {result.errors.map((err) => (
                  <li key={err}>{err}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
