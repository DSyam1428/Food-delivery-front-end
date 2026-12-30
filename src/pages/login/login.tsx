import { useState, type SubmitEvent } from "react";
import { Link, useNavigate } from "react-router";
import { isAxiosError } from "axios";
import "./login.scss";
import { IoClose, IoPhonePortrait } from "react-icons/io5";
import { IoIosArrowRoundForward, IoIosLock  } from "react-icons/io";
import { MdOutlineMail } from "react-icons/md";
import { useLogin } from "../../features/auth/useAuthMutations";
import { initialToken } from "../../features/auth/api";
import Loader from "../../components/common/Loader";

type LoginMethod = "mobile" | "email";

const Login = () => {
  const [loginMethod, setLoginMethod] = useState<LoginMethod>("mobile");
  const [inputValue, setInputValue] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();
  const { mutate: loginMutation, isPending } = useLogin();


  const isMobileMethod = loginMethod === "mobile";
  const placeholder = isMobileMethod ? "Enter your phone number" : "Enter your email";

  const handleClose = () => {
    navigate(-1);
  }

  const handleLogin = (event?: SubmitEvent<HTMLFormElement>) => {
    event?.preventDefault();
    const identifier = inputValue.trim();

    if (!identifier || !password) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    if (isMobileMethod) {
      const phone = identifier.replace(/\D/g, "");
      if (phone.length !== 10) {
        setErrorMessage("Please enter a valid 10-digit mobile number");
        return;
      }
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
      setErrorMessage("Please enter a valid email address");
      return;
    }

    const credentials = isMobileMethod
      ? { phone: identifier.replace(/\D/g, ""), password }
      : { email: identifier, password };

    loginMutation(credentials, {
      onSuccess: () => {
        setErrorMessage("");
        navigate("/");
      },
      onError: (error) => {
        const errorMsg =
          (isAxiosError<{ message?: string; Error?: Array<{ message: string }> }>(error) &&
            (error.response?.data?.message ||
              error.response?.data?.Error?.[0]?.message)) ||
          (error instanceof Error ? error.message : null) ||
          "Login failed. Please check your credentials.";
        setErrorMessage(errorMsg);
      },
      onSettled: () => {
            initialToken().then(({ requestToken }) => {
              localStorage.setItem("guestToken", requestToken);
            }).catch(error => {
              console.error("Failed to fetch guest token:", error);
            });
          }
    },
  );
  }

  const handleMethodChange = (method: LoginMethod) => {
    setLoginMethod(method);
    setInputValue("");
    setErrorMessage("");
  };

  const handleOtp = () => {
    setErrorMessage("OTP login is not available yet.");
  };

  return (
    <div className="login-page">
      {isPending && <Loader isLoading={isPending} message="Logging in..." />}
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
            type="button"
            onClick={() => handleMethodChange("mobile")}
            aria-pressed={isMobileMethod}
          >
            <IoPhonePortrait size={20} />
            Mobile (+91)
          </button>
          <button
            className={`login-method-btn ${!isMobileMethod ? "active" : ""}`}
            type="button"
            onClick={() => handleMethodChange("email")}
            aria-pressed={!isMobileMethod}
          >
            <MdOutlineMail size={20} />
            Email Address
          </button>
        </div>

        {/* Login form */}
        <form className="login-form" onSubmit={handleLogin}>
          <div className="login-input-container">
            {isMobileMethod && <span className="input-prefix">+91</span>}
            <input
              type={isMobileMethod ? "tel" : "email"}
              className="login-input"
              placeholder={placeholder}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              autoComplete={isMobileMethod ? "tel" : "email"}
              inputMode={isMobileMethod ? "tel" : "email"}
              required
            />
          </div>
          <div className="login-input-container">
            <input type="password" 
              className="login-input"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
            />
            <span className="input-error">{errorMessage}</span>
          </div>
          <div className="forgot-password">
            <IoIosLock className="forgot-password-icon" />
            <Link to="/forgot-password">Forgot Password?</Link>
          </div>
          <button type="submit" className="login-submit-btn" disabled={isPending}>
            Login
          </button>
          <div className="login-or">--or--</div>
          <button type="button" className="login-submit-btn" onClick={handleOtp}>
            Send OTP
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