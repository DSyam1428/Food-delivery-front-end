import {useState} from "react";
import { useCurrentUser } from "../../features/auth/useCurrentUser";
import { getInitials } from "../../utils/user_utils";
import { FaRegUser, FaStar } from "react-icons/fa";
import { IoLogOut } from "react-icons/io5";
import { useLogout } from "../../features/auth/useAuthMutations";
import "./myProfile.scss";
import { BsBoxSeam } from "react-icons/bs";
import { MdOutlinePayments } from "react-icons/md";
import { GoGear } from "react-icons/go";

const MyProfile = () => {
  const { data: user } = useCurrentUser();
  const [activeButton, setActiveButton] = useState<string | null>("profile");

  const logoutMutation = useLogout();
  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (!user) {
    return null;
  }

  return (
    <div className="my-profile">
      <div className="profile-info-card">
        <div className="profile-info-container">
          <div className="profile-info-initial-container">
            <div className="profile-info-initial">{getInitials(user.name)}</div>
            <div className="profile-info-details-container">
              <div className="profile-info-name">
                {user.name}{" "}
                <span className="profile-info-subscription gold-member">
                  <FaStar  color="gold"/> {"Gold Member"}
                </span>
              </div>
              <div className="profile-info-email">{user.email}</div>
            </div>
          </div>
          <div className="profile-info-logout">
            <button
              type="button"
              role="menuitem"
              className="profile-info-logout-button"
              onClick={handleLogout}
              disabled={logoutMutation.isPending}
            >
              <IoLogOut size={20} color="#dc2626" />{" "}
              <span className="profile-info-logout-button-text">Logout</span>
            </button>
          </div>
        </div>
        <div className="profile-info-buttons-container">
          <div className="profile-info-buttons">
            <button type="button" className={`profile-info-button ${activeButton === "profile" ? "active" : ""}`} onClick={() => setActiveButton("profile")}>
             <FaRegUser size={14} color={`${activeButton === "profile" ? "#ffffff" : "#fa3b01"}`} /> Profile Details
            </button>
            <button type="button" className={`profile-info-button ${activeButton === "orders" ? "active" : ""}`} onClick={() => setActiveButton("orders")}>
             <BsBoxSeam size={14} color="#2563eb" /> Order History
            </button>
            <button type="button" className={`profile-info-button ${activeButton === "payments" ? "active" : ""}`} onClick={() => setActiveButton("payments")}>
            <MdOutlinePayments size={14} color="#9333ea" />  Payment Methods
            </button>
            <button type="button" className={`profile-info-button ${activeButton === "settings" ? "active" : ""}`} onClick={() => setActiveButton("settings")}>
             <GoGear size={14} color="#4b5563" /> Account Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
