import { Link } from "react-router";
import {
  FaHome,
  FaRegHeart,
  FaRegClock,
  FaRegUser
} from "react-icons/fa";
import { IoMdNotificationsOutline } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import "./Navbar.scss";
 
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

const Navbar = () => (
  <header className="navbar">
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
            <div className="navbar-nav-profile">
              <Link to="login">
                <FaRegUser size={15} />
              </Link>
              <span className="navbar-nav-profile-text">Login</span>
            </div>
          </div>
        </nav>
      </div>
    </div>
  </header>
);

export default Navbar;
