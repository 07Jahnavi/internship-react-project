import { useNavigate } from "react-router-dom";

function Welcome() {

  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        height: "100%"
      }}
    >

      <div>

        <h1
          style={{
            fontSize: "28px",
            fontWeight: "600",
            marginBottom: "12px",
            color: "#1D1D1D"
          }}
        >
          Welcome to PopX
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "#8A8A8A",
            lineHeight: "1.6",
            marginBottom: "22px"
          }}
        >
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <button
          style={{
            width: "100%",
            padding: "15px",
            background: "linear-gradient(90deg,#6C3BFF,#7B5CFF)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "500",
            cursor: "pointer"
          }}
          onClick={() => navigate("/register")}
        >
          Create Account
        </button>

        <button
          style={{
            width: "100%",
            padding: "15px",
            marginTop: "12px",
            background: "#E6DFFF",
            border: "none",
            borderRadius: "8px",
            fontSize: "15px",
            fontWeight: "500",
            color: "#1D1D1D",
            cursor: "pointer"
          }}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>

      </div>

    </div>
  );
}

export default Welcome;