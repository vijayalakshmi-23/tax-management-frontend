export default function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Payroll</h2>
      <ul>
        <li>Dashboard</li>
        <li>Employees</li>
        <li>Payroll</li>
        <li className="active">Tax Management</li>
        <li>Reports</li>
        <li>Settings</li>
      </ul>
    </div>
  );
}