import { NavLink, Route, Routes, Navigate } from "react-router-dom";
import DashboardComponent from "./components/DashboardComponent.jsx";
import AddMedicineComponent from "./components/AddMedicineComponent.jsx";
import MedicineListComponent from "./components/MedicineListComponent.jsx";
import EditMedicineComponent from "./components/EditMedicineComponent.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">MediCare <span>Manager</span></div>
        <nav>
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/medicines">Medicine List</NavLink>
          <NavLink to="/add-medicine">Add Medicine</NavLink>
        </nav>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<DashboardComponent />} />
          <Route path="/medicines" element={<MedicineListComponent />} />
          <Route path="/add-medicine" element={<AddMedicineComponent />} />
          <Route path="/edit-medicine/:id" element={<EditMedicineComponent />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>Medicine Management System</footer>
    </div>
  );
}
