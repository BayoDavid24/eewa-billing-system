import { NavLink } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import { FiHome, FiUsers, FiCreditCard } from "react-icons/fi";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside
      className="
        group
        bg-gray-900
        text-white
        h-screen
        transition-all
        duration-300
        w-20
        hover:w-64
        flex-shrink-0
      "
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-6">
        <img src="/logo.svg" alt="EEWA" className="w-8 h-8" />
        <span className="text-xl font-bold opacity-0 group-hover:opacity-100 transition-opacity">
          EEWA
        </span>
      </div>

      <nav className="flex flex-col space-y-2 mt-6">
        <SidebarLink to="/" icon={<FiHome />} label="Dashboard" />
        <SidebarLink to="/users" icon={<FiUsers />} label="Users" />
        <SidebarLink to="/billing" icon={<FiCreditCard />} label="Billing" />
      </nav>
    </aside>
  );
};

const SidebarLink = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `
      flex items-center gap-4 px-6 py-3
      transition-colors
      ${
        isActive
          ? "bg-gray-800 text-white"
          : "text-gray-400 hover:text-white hover:bg-gray-800"
      }
    `
    }
  >
    <span className="text-xl">{icon}</span>
    <span className="opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
      {label}
    </span>
  </NavLink>
);

export default Sidebar;
