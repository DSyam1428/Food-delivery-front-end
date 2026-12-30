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
import ProfileDetails from "./components/ProfileDetails/ProfileDetails";

const MyProfileButtons = (activeButton: string) => [
  { key: "profile", label: "Profile Details", icon: <FaRegUser size={14} color={`${activeButton === "profile" ? "#ffffff" : "#fa3b01"}`} /> },
  { key: "orders", label: "Order History", icon: <BsBoxSeam size={14} color={`${activeButton === "orders" ? "#ffffff" : "#2563eb"}`} /> },
  { key: "payments", label: "Payment Methods", icon: <MdOutlinePayments size={14} color={`${activeButton === "payments" ? "#ffffff" : "#9333ea"}`} /> },
  { key: "settings", label: "Account Settings", icon: <GoGear size={14} color={`${activeButton === "settings" ? "#ffffff" : "#4b5563"}`} /> },
];

const MyProfile = () => {
  const { data: user } = useCurrentUser();
  const [activeButton, setActiveButton] = useState<string>("profile");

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
            {MyProfileButtons(activeButton).map(({key, label, icon}) => (
              <button key={key} type="button" className={`profile-info-button ${activeButton === key ? "active" : ""}`} onClick={() => setActiveButton(key)}>
             {icon} {label}
            </button>
            ) )}
          </div>
        </div>
      </div>
      <div className="profile-details-content">
        {activeButton === "profile" && <ProfileDetails user={user} />}
        {/* {activeButton === "orders" && <OrderHistory user={user} />}
        {activeButton === "payments" && <PaymentMethods user={user} />}
        {activeButton === "settings" && <AccountSettings user={user} />} */}
      </div>
    </div>
  );
};

export default MyProfile;
