import { useEffect, useState } from "react";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  return (
    <div>
      <h1>Payroll Dashboard</h1>

      {!data ? <p>Loading...</p> :
        <div className="cards">
          <div className="card">
            <h3>Employees</h3>
            <p>{data.employees}</p>
          </div>
          <div className="card">
            <h3>Payroll</h3>
            <p>{data.payrollProcessed}</p>
          </div>
          <div className="card">
            <h3>Tax Status</h3>
            <p>{data.taxStatus}</p>
          </div>
        </div>
      }
    </div>
  );
}