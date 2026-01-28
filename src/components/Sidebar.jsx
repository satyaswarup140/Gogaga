import "../styles/sidebar.css";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">gogaga</h2>

      <nav>
        <p className="menu-title">MENU</p>
        <ul>
          <li className="active">Dashboard</li>
          <li>Leads</li>
          <li>Itineraries</li>
          <li>Google Reviews</li>
          <li>Vouchers</li>
          <li>Accounts</li>
          <li>Reports</li>
        </ul>

        <p className="menu-title">USER CONTROL</p>
        <ul>
          <li>User Settings</li>
          <li>Master Settings</li>
          <li>HRM</li>
          <li>Assets Management</li>
        </ul>
      </nav>
    </aside>
  );
}
