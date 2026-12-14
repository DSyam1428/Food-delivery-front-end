import { useState } from "react";
import { useNavigate } from "react-router";
import { IoClose } from "react-icons/io5";
import "./signup.scss";
import { useRegister } from "../../features/auth/useAuthMutations";
import type { ISignup } from "../../features/auth/types";

const Signup = () => {
  const navigate = useNavigate();
  const [submitMessage, setSubmitMessage] = useState<string>("");
  const [formData, setFormData] = useState<ISignup>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalcode: "",
    country: "",
    image: "",
  });
  const registerMutation = useRegister();

  const handleClose = () => {
    navigate(-1);
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitMessage("");
    registerMutation.mutate(formData, {
      onSuccess: () => setSubmitMessage("Signup successful!"),
      onError: (error) => {
        console.error("Signup failed:", error);
        setSubmitMessage("Signup failed. Please try again.");
      },
    });
    navigate(-2);
  };

  return (
    <div className="signup">
      <div className="signup-container">
        <div className="signup-header-top">
          <div className="signup-header-content">
            <h1 className="signup-brand-text">
              Create your Bite<span>Now</span>{" "}
              Account.
            </h1>
            <p className="signup-brand-subtext">
              Sign up for faster checkout, to save addresses, favorites, and
              track orders.
            </p>
          </div>
          <button
            className="signup-close-icon"
            type="button"
            aria-label="Close"
            onClick={handleClose}
          >
            <IoClose size={24} />
          </button>
        </div>
        <form
          className="signup-form"
          onSubmit={handleSubmit}
        >
          <div className="signup-form-group">
            <label htmlFor="name">Full Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="signup-input"
              autoComplete="name"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="signup-input"
              autoComplete="email"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="signup-input"
              autoComplete="new-password"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
              className="signup-input"
              autoComplete="new-password"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="phone">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="signup-input"
              autoComplete="tel"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="signup-input"
              autoComplete="street-address"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="city">City</label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={(e) =>
                setFormData({ ...formData, city: e.target.value })
              }
              className="signup-input"
              autoComplete="address-level2"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="zip">ZIP Code</label>
            <input
              type="text"
              id="zip"
              name="zip"
              value={formData.postalcode}
              onChange={(e) =>
                setFormData({ ...formData, postalcode: e.target.value })
              }
              className="signup-input"
              autoComplete="postal-code"
            />
          </div>
          <div className="signup-form-group">
            <label htmlFor="country">Country</label>
            <input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={(e) =>
                setFormData({ ...formData, country: e.target.value })
              }
              className="signup-input"
              autoComplete="country-name"
            />
          </div>
          {submitMessage && (
            <p className="signup-message" role="status">{submitMessage}</p>
          )}
          <button type="submit" className="signup-submit-button" disabled={registerMutation.isPending}>
            {registerMutation.isPending ? "Signing up..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
