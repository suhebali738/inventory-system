
import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  TextField,
} from "@mui/material";

import type { DashboardClient } from "../../data/dashboardData";

interface AddClientDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (client: Omit<DashboardClient, "id">) => void;
  nextClientCode: string;
  nextClientId: number;
}

const initialForm = {
  clientCode: "",
  clientName: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  gstNumber: "",
  status: "active" as "active" | "inactive",
  createdDate: "",
};

const AddClientDialog = ({
  open,
  onClose,
  onSave,
  nextClientCode,
  nextClientId,
}: AddClientDialogProps) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm({
        ...initialForm,
        clientCode: nextClientCode,
        createdDate: new Date().toISOString().split("T")[0],
      });
      setError("");
    }
  }, [open, nextClientCode]);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const handleSave = () => {
    if (!form.clientName.trim()) {
      setError("Company / Client Name is required.");
      return;
    }

    if (
      form.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      setError("Please enter a valid email address.");
      return;
    }

    onSave(form);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle sx={{ fontWeight: 600 }}>
        Add New Client
      </DialogTitle>

      <DialogContent dividers>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 2,
            mt: 1,
          }}
        >
          <TextField
            label="Client ID"
            value={nextClientId}
            fullWidth
            disabled
          />

          <TextField
            label="Client Code"
            value={form.clientCode}
            fullWidth
            disabled
          />

          <TextField
            label="Company / Client Name"
            value={form.clientName}
            onChange={(e) =>
              handleChange("clientName", e.target.value)
            }
            required
            fullWidth
          />

          <TextField
            label="Contact Person"
            value={form.contactPerson}
            onChange={(e) =>
              handleChange("contactPerson", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="Email Address"
            type="email"
            value={form.email}
            onChange={(e) =>
              handleChange("email", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="Phone Number"
            value={form.phone}
            onChange={(e) =>
              handleChange("phone", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="City"
            value={form.city}
            onChange={(e) =>
              handleChange("city", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="State"
            value={form.state}
            onChange={(e) =>
              handleChange("state", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="GST Number"
            value={form.gstNumber}
            onChange={(e) =>
              handleChange("gstNumber", e.target.value)
            }
            fullWidth
          />

          <TextField
            label="Status"
            select
            value={form.status}
            onChange={(e) =>
              handleChange("status", e.target.value)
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
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            label="Address"
            value={form.address}
            onChange={(e) =>
              handleChange("address", e.target.value)
            }
            fullWidth
            multiline
            minRows={2}
            sx={{
              gridColumn: {
                xs: "span 1",
                sm: "span 2",
              },
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button
          onClick={onClose}
          color="inherit"
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Client
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddClientDialog;
