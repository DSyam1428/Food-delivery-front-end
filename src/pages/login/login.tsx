import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { isAxiosError } from "axios";
import "./login.scss";
import { IoClose, IoPhonePortrait } from "react-icons/io5";
import { IoIosArrowRoundForward } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import useAuthQueries from "../../api/queries/useAuthQueries";

type LoginMethod = "mobile" | "email";

const Login = () => {
  const [loginMethod, setLoginMethod] = useState<LoginMethod>("mobile");
  const [inputValue, setInputValue] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { useLogin } = useAuthQueries();
  const loginMutation = useLogin();


  const isMobileMethod = loginMethod === "mobile";
  const placeholder = isMobileMethod ? "Enter your phone number" : "Enter your email";

  const handleClose = () => {
    navigate(-1);
  }

  const handleLogin = () => {
    if (!inputValue || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    const credentials = isMobileMethod
      ? { phone: inputValue, password }
      : { email: inputValue, password };

    loginMutation.mutate(credentials, {
      onSuccess: () => {
        setErrorMessage("");
        navigate("/");
      },
      onError: (error) => {
        console.error("Login failed:", error);
        const errorMsg = (isAxiosError<{ message?: string }>(error) && error.response?.data?.message) || "Login failed. Please check your credentials.";
        setErrorMessage(errorMsg);
      }
    });
  }

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Header with close icon */}
        <div className="login-header-top">
          <div className="login-header-content">
            <h1 className="brand-text">
              Welcome to Bite<span className="brand-text-highlight">Now</span>
            </h1>
            <h5 className="brand-subtext">
              Sign in to save addresses, favorites, and track orders.
            </h5>
          </div>
          <button className="close-icon" aria-label="Close" onClick={handleClose}>
            <IoClose size={24} />
          </button>
        </div>

        {/* Login method selector */}
        <div className="login-method-selector">
          <button
            className={`login-method-btn ${isMobileMethod ? "active" : ""}`}
            onClick={() => setLoginMethod("mobile")}
            aria-pressed={isMobileMethod}
          >
            <IoPhonePortrait size={20} />
            Mobile (+91)
          </button>
          <button
            className={`login-method-btn ${!isMobileMethod ? "active" : ""}`}
            onClick={() => setLoginMethod("email")}
            aria-pressed={!isMobileMethod}
          >
            <MdOutlineMail size={20} />
            Email Address
          </button>
        </div>

        {/* Login form */}
        <form className="login-form" onSubmit={(e) => e.preventDefault()}>
          <div className="login-input-container">
            {isMobileMethod && <span className="input-prefix">+91</span>}
            <input
              type={isMobileMethod ? "tel" : "email"}
              className="login-input"
              placeholder={placeholder}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
            />
          </div>
          <div className="login-input-container">
            <input type="password" 
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span className="input-error">{errorMessage}</span>
          </div>
          <button type="button" className="login-submit-btn" onClick={handleLogin} disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Logging in..." : "Login"}
          </button>
          <div className="login-or">--or--</div>
          <button type="submit" className="login-submit-btn" onClick={handleLogin} disabled={loginMutation.isPending}>
            {loginMutation.isPending ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
        {/* Don't have an account? */}
        <div className="login-footer">
          <span>New to BiteNow?</span>
          <Link className="signup-link" to="/signup">Create Account <IoIosArrowRoundForward size={24} /></Link>
        </div>

        {/* Footer link */}
        <button className="footer-text" onClick={handleClose}>Skip & Continue as Guest</button>
      </div>
    </div>
  );
};

export default Login;