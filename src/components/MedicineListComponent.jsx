import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api.js";

export default function MedicineListComponent() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadMedicines() {
    try {
      setError("");
      const response = await API.get("/medicines");
      setMedicines(response.data);
    } catch (err) {
      setError(err.response?.data?.message || "Cannot load medicines. Make sure backend and MongoDB are running.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadMedicines(); }, []);

  async function deleteMedicine(id) {
    if (!window.confirm("Are you sure you want to delete this medicine?")) return;
    try {
      await API.delete(`/medicines/${id}`);
      setMedicines((items) => items.filter((m) => m._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
    }
  }

  return (
    <section>
      <div className="page-heading"><div><p className="eyebrow">INVENTORY</p><h1>Medicine List</h1><p className="muted">View, edit and remove medicines.</p></div><Link className="button" to="/add-medicine">+ Add Medicine</Link></div>
      {error && <p className="error">{error}</p>}
      <div className="panel">
        {loading ? <p>Loading medicines...</p> : medicines.length === 0 ? <p className="muted">No medicines found. Add your first medicine.</p> : (
          <div className="table-wrap"><table><thead><tr><th>Name</th><th>Category</th><th>Quantity</th><th>Price</th><th>Expiry date</th><th>Actions</th></tr></thead>
            <tbody>{medicines.map((m) => <tr key={m._id}>
              <td>{m.name}</td><td>{m.category || "-"}</td><td>{m.quantity}</td><td>₹{Number(m.price).toFixed(2)}</td>
              <td>{m.expiryDate ? new Date(m.expiryDate).toLocaleDateString() : "-"}</td>
              <td className="actions"><Link className="small-button" to={`/edit-medicine/${m._id}`}>Edit</Link><button className="small-button danger" onClick={() => deleteMedicine(m._id)}>Delete</button></td>
            </tr>)}</tbody>
          </table></div>
        )}
      </div>
    </section>
  );
}
