import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API from "../api.js";

export default function EditMedicineComponent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", category: "", quantity: "", price: "", expiryDate: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/medicines/${id}`)
      .then(({ data }) => setForm({
        name: data.name || "", category: data.category || "", quantity: data.quantity ?? "",
        price: data.price ?? "", expiryDate: data.expiryDate ? data.expiryDate.slice(0, 10) : ""
      }))
      .catch(() => setError("Medicine not found or backend is unavailable."))
      .finally(() => setLoading(false));
  }, [id]);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      await API.put(`/medicines/${id}`, { ...form, quantity: Number(form.quantity), price: Number(form.price) });
      navigate("/medicines");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update medicine.");
    }
  }

  if (loading) return <p>Loading medicine...</p>;

  return (
    <section className="form-panel">
      <div className="page-heading"><div><p className="eyebrow">INVENTORY</p><h1>Edit Medicine</h1></div></div>
      <form onSubmit={submit} className="medicine-form">
        <label>Medicine name *<input name="name" value={form.name} onChange={change} required /></label>
        <label>Category<input name="category" value={form.category} onChange={change} /></label>
        <label>Quantity *<input type="number" min="0" name="quantity" value={form.quantity} onChange={change} required /></label>
        <label>Price *<input type="number" min="0" step="0.01" name="price" value={form.price} onChange={change} required /></label>
        <label>Expiry date<input type="date" name="expiryDate" value={form.expiryDate} onChange={change} /></label>
        {error && <p className="error full">{error}</p>}
        <div className="form-actions"><button className="button">Update Medicine</button><Link className="button secondary" to="/medicines">Cancel</Link></div>
      </form>
    </section>
  );
}
