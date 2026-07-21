import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Admin Panel</h2>

      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>

        <li>
          <Link to="/Users">Users</Link>
        </li>

        <li>
          <Link to="/Products">Products</Link>
        </li>

        <li>
          <Link to="/Settings">Settings</Link>
        </li>
        <li>
  <Link to="/Orders">Orders</Link>
</li>
      </ul>
    </div>
  );
}

export default Sidebar;