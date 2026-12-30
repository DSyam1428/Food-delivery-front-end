import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  FaHome,
  FaRegHeart,
  FaRegClock,
  FaRegUser,
  FaAngleDown,
  FaStar,
  FaHandsHelping,
} from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoCartOutline, IoLogOut } from "react-icons/io5";
import { BsBoxSeam } from "react-icons/bs";
import { GrLocationPin } from "react-icons/gr";
import { GoGear } from "react-icons/go";
import { MdOutlinePayments } from "react-icons/md";
import "./Navbar.scss";
import { useCurrentUser } from "../../features/auth/useCurrentUser";
import { useLogout } from "../../features/auth/useAuthMutations";
import { initialToken } from "../../features/auth/api";
import Loader from "../common/Loader";

const getInitials = (name: string | undefined) => {
  if (!name) return "";
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

const menuItems: Array<{ id: string; label: string; icon: React.ReactNode; to?: string }> = [
  { id: "profile", label: "My Profile", to: "/myProfile", icon: <FaRegUser size={14} color="#fa3b01" /> },
  { id: "orders", label: "Past Orders", icon: <BsBoxSeam size={14} color="#2563eb" /> },
  { id: "addresses", label: "Saved Addresses", icon: <GrLocationPin size={14} color="#16a34a" /> },
  { id: "payments", label: "Payment Methods", icon: <MdOutlinePayments size={14} color="#9333ea" /> },
  { id: "settings", label: "Account Settings", icon: <GoGear size={14} color="#4b5563" /> },
  { id: "help", label: "Help", icon: <FaHandsHelping size={14} color="#0891b2" /> },
];
 
interface NavItem {
  id: string;
  to: string;
  icon: React.ReactNode;
  badge?: number;
  label?: string;
  className: string;
  badgeClassName?: string;
}

const navItems: NavItem[] = [
  {
    id: "home",
    to: "Home",
    icon: <FaHome size={18} />,
    className: "navbar-nav-home"
  },
  {
    id: "wishlist",
    to: "Menu",
    icon: <FaRegHeart size={18} />,
    badge: 2,
    className: "navbar-nav-wishlist",
    badgeClassName: "navbar-nav-wishlist-badge"
  },
  {
    id: "notifications",
    to: "Category",
    icon: <IoMdNotificationsOutline size={18} />,
    badge: 3,
    className: "navbar-nav-notifications",
    badgeClassName: "navbar-nav-notifications-badge"
  },
  {
    id: "cart",
    to: "Contact",
    icon: <IoCartOutline size={18} />,
    badge: 0,
    className: "navbar-nav-cart",
    badgeClassName: "navbar-nav-cart-badge"
  }
];

const NavItem = ({ item }: { item: NavItem }) => (
  <div className={item.className}>
    <Link to={item.to}>{item.icon}</Link>
    {item.badge !== undefined && (
      <span className={item.badgeClassName}>{item.badge}</span>
    )}
  </div>
);


const Navbar = () => {
  const { data: user, isLoading } = useCurrentUser();
  const navigate = useNavigate();
  const {mutate:logoutMutation, isPending: isLogoutPending} = useLogout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleLogin = () => {
    navigate("/login");
  };

  const handleLogout = () => {
    setIsMenuOpen(false);
    logoutMutation(undefined, { onSuccess: () => {
      navigate("/");
      initialToken().then(({ requestToken }) => {
        localStorage.setItem("guestToken", requestToken);
      }).catch(error => {
        console.error("Failed to fetch guest token:", error);
      });
    }});
  };

  const handleMenuItemClick = (to?: string) => {
    setIsMenuOpen(false);
    if (to) navigate(to);
  };

  return(
  <header className={`navbar${user ? " navbar--signed-in" : ""}`}>
   <Loader
    isLoading={isLoading || isLogoutPending}
    message={isLogoutPending ? "Logging out..." : "Loading user..."}
   />
    <div className="navbar-child">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="navbar-brand-link">
            <div className="navbar-brand-icon">
              <FaRegClock size={20} color="white" />
            </div>
            <div className="navbar-brand-text">
              Bite<span className="navbar-brand-text-highlight">Now</span>
            </div>
          </Link>
        </div>

        <nav className="navbar-nav">
          <div className="navbar-nav-list">
            {navItems.map((item) => (
              <NavItem key={item.id} item={item} />
            ))}
            <div ref={profileRef} className={`navbar-nav-profile${user ? " navbar-nav-profile--signed-in" : ""}`}>
              {user ? (
                <>
                <button
                  type="button"
                  className="navbar-nav-profile-signed-in-container"
                  aria-haspopup="menu"
                  aria-expanded={isMenuOpen}
                  onClick={() => setIsMenuOpen((open) => !open)}
                >
                  <span className="navbar-nav-profile-signed-in-container-header-initials">{getInitials(user.name)}</span>
                  <span className="navbar-nav-profile-text" title={user.name}>{user.name}</span>
                  <FaAngleDown
                    size={14}
                    className={`navbar-nav-profile-chevron${isMenuOpen ? " navbar-nav-profile-chevron--open" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {isMenuOpen && (
                <div className="navbar-nav-profile-signed-in-dropdown-container" role="menu">
                  <div className="navbar-nav-profile-signed-in-dropdown-header">
                    <div className="navbar-nav-profile-signed-in-dropdown-header-content">
                     <span className="navbar-nav-profile-signed-in-dropdown-header-initials">{getInitials(user.name)}</span>
                     <div className="navbar-nav-profile-signed-in-dropdown-header-userdetails">
                     <span className="navbar-nav-profile-signed-in-dropdown-header-name">{user.name}</span>
                     <span className="navbar-nav-profile-signed-in-dropdown-header-email">{user.email}</span>
                     </div>
                    </div>
                    <div className="navbar-nav-profile-signed-in-dropdown-header-subscription">
                      <span className="navbar-nav-profile-signed-in-dropdown-header-subscription-text"><FaStar size={14} color="gold"/> BiteNow Gold</span>
                      <span>1 order</span>
                    </div>
                  </div>
                  <div className="navbar-nav-profile-signed-in-dropdown-body">
                    {menuItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        className="navbar-nav-profile-signed-in-dropdown-body-item-group"
                        onClick={() => handleMenuItemClick(item.to)}
                      >
                        {item.icon} <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                  <div className="navbar-nav-profile-signed-in-dropdown-footer">
                    <button
                      type="button"
                      role="menuitem"
                      className="navbar-nav-profile-signed-in-dropdown-footer-logout-button"
                      onClick={handleLogout}
                      disabled={logoutMutation.isPending}
                    >
                      <IoLogOut size={20} color="#dc2626" /> <span className="navbar-nav-profile-signed-in-dropdown-footer-logout-button-text">Logout</span>
                    </button>
                  </div>
                </div>
                )}
                </>
              ) : (
                <button className="navbar-nav-profile-login-button" onClick={handleLogin}>
                    <FaRegUser size={15} />
                  <span className="navbar-nav-profile-text">Login</span>
                </button>
              )}
            </div>
          </div>
        </nav>
      </div>
    </div>
  </header>
)};

export default Navbar;
