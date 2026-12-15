import Dashboard from "../pages/Dashboard/Dashboard";
import Tickets from "../pages/Tickets/Tickets";
import Assets from "../pages/Assets/Assets";
import { Routes, Route } from "react-router-dom";


const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route
        path="/clients"
        element={<div>Clients</div>}
      />

      <Route
        path="/employees"
        element={<div>Employees</div>}
      />

      <Route
        path="/assets"
        element={<Assets />}
      />

      <Route
        path="/hardware"
        element={<div>Hardware</div>}
      />

      <Route
        path="/software"
        element={<div>Software</div>}
      />

      <Route
        path="/licenses"
        element={<div>Licenses</div>}
      />

      <Route
        path="/tickets"
        element={<Tickets />}
      />

      <Route
        path="/reports"
        element={<div>Reports</div>}
      />

      <Route
        path="/settings"
        element={<div>Settings</div>}
      />
    </Routes>
  );
};

export default AppRoutes;