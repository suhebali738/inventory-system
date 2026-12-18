
import Dashboard from "../pages/Dashboard/Dashboard";
import Tickets from "../pages/Tickets/Tickets";
import Assets from "../pages/Assets/Assets";
import Clients from "../pages/Clients/Clients";
import Employees from "../pages/Employees/Employees";
import Hardware from "../pages/Hardware/Hardware";
import Software from "../pages/Software/Software";
import Licenses from "../pages/Licenses/Licenses";
import Reports from "../pages/Reports/Reports";
import Settings from "../pages/Settings/Settings";
import PermissionRoute from "../components/auth/PermissionRoute";

import { Routes, Route } from "react-router-dom";

const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PermissionRoute permission="dashboard:view">
            <Dashboard />
          </PermissionRoute>
        }
      />

      <Route
        path="/clients"
        element={
          <PermissionRoute permission="clients:view">
            <Clients />
          </PermissionRoute>
        }
      />

      <Route
        path="/employees"
        element={
          <PermissionRoute permission="employees:view">
            <Employees />
          </PermissionRoute>
        }
      />

      <Route
        path="/assets"
        element={
          <PermissionRoute permission="assets:view">
            <Assets />
          </PermissionRoute>
        }
      />

      <Route
        path="/hardware"
        element={
          <PermissionRoute permission="hardware:view">
            <Hardware />
          </PermissionRoute>
        }
      />

      <Route
        path="/software"
        element={
          <PermissionRoute permission="software:view">
            <Software />
          </PermissionRoute>
        }
      />

      <Route
        path="/licenses"
        element={
          <PermissionRoute permission="licenses:view">
            <Licenses />
          </PermissionRoute>
        }
      />

      <Route
        path="/tickets"
        element={
          <PermissionRoute permission="tickets:view">
            <Tickets />
          </PermissionRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <PermissionRoute permission="reports:view">
            <Reports />
          </PermissionRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <PermissionRoute permission="settings:view">
            <Settings />
          </PermissionRoute>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
