import { NavLink } from "react-router-dom";
function Navbar() {
  return (
    <nav>
      <ul>
        <li>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            <i className="fa-solid fa-cube"></i>
            <span>Fridge</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/waste"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            <i className="fa-solid fa-recycle"></i>
            <span>Waste</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/cooking"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            <i className="fa-solid fa-utensils"></i>
            <span>Cooking</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/Addpropage"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            <i className="fa-solid fa-bell"></i>
            <span>Add Product</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/family"
            className={({ isActive }) => (isActive ? "active-link" : "")}
          >
            <i className="fa-solid fa-house-user"></i>
            <span>Family</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
