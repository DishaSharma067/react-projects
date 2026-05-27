import { useState } from "react";
import Login  from "./components/Login";
import Signup from "./components/Signup";


export default function App() {
  const [page, setPage] = useState("signup"); // "login" | "signup"
  const handleLogin = async ({ email, password }) => {
    console.log("Login →", email, password);
  };

  const handleSignup = async ({ firstName, lastName, email, password, confirmPassword }) => {
    console.log("Signup →", firstName, lastName, email, password, confirmPassword);
  };

  const handleGoogleLogin  = () => console.log("Google login");
  const handleGoogleSignup = () => console.log("Google signup");
  const handleForgotPw     = () => console.log("Forgot password");

  if (page === "signup") {
    return (
      <Signup
        onSignup={handleSignup}
        onLogin={() => setPage("login")}
        onGoogleSignup={handleGoogleSignup}
      />
    );
  }

  return (
    <Login
      onLogin={handleLogin}
      onSignUp={() => setPage("signup")}
      onForgotPassword={handleForgotPw}
      onGoogleLogin={handleGoogleLogin}
    />
  );
}