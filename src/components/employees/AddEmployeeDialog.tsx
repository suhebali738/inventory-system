import { useEffect, useState, type FormEvent } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import type { DashboardEmployee } from "../../data/dashboardData";

interface AddEmployeeDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (employee: Omit<DashboardEmployee, "id">) => void;
  nextEmployeeCode: string;
  nextEmployeeId: number;
}

type EmployeeForm = Omit<DashboardEmployee, "id">;

const initialForm: EmployeeForm = {
  employeeCode: "",
  employeeName: "",
  email: "",
  phone: "",
  department: "",
  city: "",
  status: "active",
  createdDate: "",
};

const AddEmployeeDialog = ({
  open,
  onClose,
  onSave,
  nextEmployeeCode,
  nextEmployeeId,
}: AddEmployeeDialogProps) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm({
        ...initialForm,
        employeeCode: nextEmployeeCode,
        createdDate: new Date().toISOString().split("T")[0],
      });
      setError("");
    }
  }, [open, nextEmployeeCode]);

  const handleChange = <Field extends keyof EmployeeForm>(
    field: Field,
    value: EmployeeForm[Field]
  ) => {
    setForm((previous) => ({ ...previous, [field]: value }));
    setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.employeeName.trim()) {
      setError("Employee name is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!form.department.trim()) {
      setError("Department is required.");
      return;
    }

    onSave({
      ...form,
      employeeName: form.employeeName.trim(),
      email: form.email.trim(),
      department: form.department.trim(),
      city: form.city.trim(),
      phone: form.phone.trim(),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      scroll="paper"
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography variant="h6" fontWeight={700}>
          Add Employee
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Enter employee details to add a new record.
        </Typography>
      </DialogTitle>

      <Box component="form" onSubmit={handleSubmit}>
        <DialogContent dividers sx={{ display: "grid", gap: 2 }}>
          {error && <Alert severity="error">{error}</Alert>}

          <Paper
            variant="outlined"
            sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2 }}
          >
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
              Employee information
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Employee ID"
                value={nextEmployeeId}
                fullWidth
                disabled
              />
              <TextField
                label="Employee Code"
                value={form.employeeCode}
                fullWidth
                disabled
              />
              <TextField
                label="Full Name"
                value={form.employeeName}
                onChange={(event) =>
                  handleChange("employeeName", event.target.value)
                }
                required
                autoFocus
                fullWidth
              />
              <TextField
                label="Email Address"
                type="email"
                value={form.email}
                onChange={(event) => handleChange("email", event.target.value)}
                required
                fullWidth
              />
              <TextField
                label="Phone Number"
                type="tel"
                value={form.phone}
                onChange={(event) => handleChange("phone", event.target.value)}
                fullWidth
              />
              <TextField
                label="City"
                value={form.city}
                onChange={(event) => handleChange("city", event.target.value)}
                fullWidth
              />
            </Box>
          </Paper>

          <Paper
            variant="outlined"
            sx={{ p: { xs: 1.5, sm: 2 }, borderRadius: 2 }}
          >
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
              Work details
            </Typography>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                label="Department"
                value={form.department}
                onChange={(event) =>
                  handleChange("department", event.target.value)
                }
                required
                fullWidth
              />
              <TextField
                select
                label="Status"
                value={form.status}
                onChange={(event) =>
                  handleChange(
                    "status",
                    event.target.value === "inactive" ? "inactive" : "active"
                  )
                }
                fullWidth
              >
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </TextField>
              <TextField
                label="Created Date"
                type="date"
                value={form.createdDate}
                fullWidth
                disabled
                slotProps={{ inputLabel: { shrink: true } }}
                sx={{ gridColumn: { xs: "auto", sm: "1 / -1" } }}
              />
            </Box>
          </Paper>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Save Employee
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default AddEmployeeDialog;
