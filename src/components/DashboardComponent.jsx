import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api.js";

export default function DashboardComponent() {
  const [medicines, setMedicines] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/medicines")
      .then((res) => setMedicines(res.data))
      .catch(() => setError("Cannot connect to backend. Please start the server."));
  }, []);

  const lowStock = medicines.filter((m) => Number(m.quantity) <= 10).length;
  const expired = medicines.filter((m) => m.expiryDate && new Date(m.expiryDate) < new Date()).length;

  return (
    <section>
      <div className="page-heading">
        <div><p className="eyebrow">OVERVIEW</p><h1>Dashboard</h1><p className="muted">Manage your medicine inventory in one place.</p></div>
        <Link className="button" to="/add-medicine">+ Add Medicine</Link>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="stats">
        <article className="stat-card"><span>Total medicines</span><strong>{medicines.length}</strong></article>
        <article className="stat-card"><span>Low stock (10 or less)</span><strong>{lowStock}</strong></article>
        <article className="stat-card"><span>Expired medicines</span><strong>{expired}</strong></article>
      </div>
      <div className="panel">
        <h2>Recently added medicines</h2>
        {medicines.length === 0 ? <p className="muted">No medicines added yet.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Name</th><th>Category</th><th>Quantity</th><th>Expiry date</th></tr></thead>
            <tbody>{medicines.slice(0, 5).map((m) => <tr key={m._id}><td>{m.name}</td><td>{m.category || "-"}</td><td>{m.quantity}</td><td>{m.expiryDate ? new Date(m.expiryDate).toLocaleDateString() : "-"}</td></tr>)}</tbody>
          </table></div>
        )}
      </div>
    </section>
  );
}
