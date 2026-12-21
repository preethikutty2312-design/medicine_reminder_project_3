import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api.js";

const initial = { name: "", category: "", quantity: "", price: "", expiryDate: "" };

export default function AddMedicineComponent() {
  const [form, setForm] = useState(initial);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    if (!form.name.trim() || form.quantity === "" || form.price === "") {
      setError("Medicine name, quantity and price are required.");
      return;
    }
    try {
      setSaving(true);
      await API.post("/medicines", { ...form, quantity: Number(form.quantity), price: Number(form.price) });
      navigate("/medicines");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save medicine. Check backend connection.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="form-panel">
      <div className="page-heading"><div><p className="eyebrow">INVENTORY</p><h1>Add Medicine</h1></div><Link className="button secondary" to="/medicines">View List</Link></div>
      <form onSubmit={submit} className="medicine-form">
        <label>Medicine name *<input name="name" value={form.name} onChange={change} placeholder="e.g. Paracetamol" required /></label>
        <label>Category<input name="category" value={form.category} onChange={change} placeholder="e.g. Tablet" /></label>
        <label>Quantity *<input type="number" min="0" name="quantity" value={form.quantity} onChange={change} required /></label>
        <label>Price *<input type="number" min="0" step="0.01" name="price" value={form.price} onChange={change} required /></label>
        <label>Expiry date<input type="date" name="expiryDate" value={form.expiryDate} onChange={change} /></label>
        {error && <p className="error full">{error}</p>}
        <div className="form-actions"><button className="button" disabled={saving}>{saving ? "Saving..." : "Save Medicine"}</button><Link className="button secondary" to="/medicines">Cancel</Link></div>
      </form>
    </section>
  );
}
