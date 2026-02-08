export default function Reports() {
  return (
    <div>
      <h1>Tax Reports</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <p>25</p>
        </div>
        <div className="card">
          <h3>Tax Collected</h3>
          <p>₹1,20,000</p>
        </div>
        <div className="card">
          <h3>Pending Proofs</h3>
          <p>5</p>
        </div>
      </div>

      <p style={{ marginTop: 20 }}>
        Graphs can be added for monthly tax analytics.
      </p>
    </div>
  );
}