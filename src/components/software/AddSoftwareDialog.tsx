
import { useEffect, useRef, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import type { DashboardSoftware } from "../../data/dashboardData";

interface AddSoftwareDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (software: Omit<DashboardSoftware, "id">) => void;
  nextSoftwareId: number;
  existingSoftware: DashboardSoftware[];
  clients: {
    id: number;
    clientName: string;
  }[];
}

const initialForm = {
  softwareName: "",
  client: "",
  clientName: "",
  category: "",
  status: "active",
  licenseType: "",
  licenseKey: "",
  purchaseDate: "",
  expiryDate: "",
  quantity: "1",
};

const clients = [
  { id: "abc", name: "ABC Pvt Ltd" },
  { id: "xyz", name: "XYZ Ltd" },
  { id: "pqr", name: "PQR Solutions" },
];

const categories = [
  "Productivity",
  "Accounting",
  "Security",
  "Engineering",
  "Design",
  "Browser",
  "Communication",
  "Operating System",
  "Other",
];

const licenseTypes = [
  "Subscription",
  "Annual",
  "Perpetual",
  "Free",
];

const AddSoftwareDialog = ({
  open,
  onClose,
  onSave,
  nextSoftwareId,
  existingSoftware,
  clients,
}: AddSoftwareDialogProps) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLicenseKey, setShowLicenseKey] = useState(false);

  const submitLock = useRef(false);

  useEffect(() => {
    if (open) {
      setForm(initialForm);
      setError("");
      setIsSubmitting(false);
      setShowLicenseKey(false);
      submitLock.current = false;
    }
  }, [open, nextSoftwareId]);

  const handleChange = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setError("");
  };

  const handleSubmit = () => {
    if (submitLock.current) {
      return;
    }

    // 1. Required field validation
    if (
      !form.softwareName.trim() ||
      !form.client ||
      !form.category ||
      !form.licenseType ||
      !form.purchaseDate ||
      !form.quantity
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    // 2. Quantity validation
    const quantity = Number(form.quantity);

    if (!Number.isInteger(quantity) || quantity <= 0) {
      setError("Quantity must be a valid positive whole number.");
      return;
    }

    // 3. Get today's date in local YYYY-MM-DD format
    const now = new Date();

    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    // 4. Purchase date validation
    if (form.purchaseDate > today) {
      setError("Purchase Date cannot be in the future.");
      return;
    }

    // 5. Expiry date validation
    if (
      form.expiryDate &&
      form.expiryDate < form.purchaseDate
    ) {
      setError(
        "Expiry Date cannot be earlier than Purchase Date."
      );
      return;
    }

    // 6. Validate selected client
    const selectedClient = clients.find(
      (client) => String(client.id) === form.client
    );

    if (!selectedClient) {
      setError("Please select a valid client.");
      return;
    }

    // 7. Duplicate License Key validation
    const normalizedLicenseKey = form.licenseKey
      .trim()
      .toLowerCase();

    if (normalizedLicenseKey) {
      const duplicateLicenseKey = existingSoftware.some(
        (software) =>
          software.licenseKey?.trim().toLowerCase() ===
          normalizedLicenseKey
      );

      if (duplicateLicenseKey) {
        setError(
          "This License Key is already registered."
        );
        return;
      }
    }

    // 8. Calculate software status
    const softwareStatus:
      | "active"
      | "expired"
      | "inactive" =
      form.status === "inactive"
        ? "inactive"
        : form.expiryDate && form.expiryDate < today
          ? "expired"
          : "active";

    // 9. Prepare software record
    const newSoftware: Omit<DashboardSoftware, "id"> = {
      softwareName: form.softwareName.trim(),
      client: form.client,
      clientName: selectedClient.clientName,
      category: form.category,
      status: softwareStatus,
      licenseType: form.licenseType,
      licenseKey: form.licenseKey.trim(),
      purchaseDate: form.purchaseDate,
      expiryDate: form.expiryDate,
      quantity,
    };

    // 10. Save software
    submitLock.current = true;
    setIsSubmitting(true);

    try {
      onSave(newSoftware);
      setForm(initialForm);
      setError("");
    } finally {
      submitLock.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={isSubmitting ? undefined : onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle fontWeight={700}>
        Add New Software
      </DialogTitle>

      <DialogContent>
        <Box
          component="form"
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 2,
            pt: 2,
          }}
        >
          {error && (
            <Box sx={{ gridColumn: "1 / -1" }}>
              <Alert severity="error">{error}</Alert>
            </Box>
          )}

          {/* Software Information */}

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Typography variant="subtitle1" fontWeight={700}>
              Software Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="Software ID"
            fullWidth
            value={nextSoftwareId}
            InputProps={{ readOnly: true }}
          />

          <TextField
            label="Software Name"
            required
            fullWidth
            value={form.softwareName}
            onChange={(e) =>
              handleChange("softwareName", e.target.value)
            }
            placeholder="e.g. Microsoft 365 Business Standard"
          />

          <TextField
            select
            label="Client"
            required
            fullWidth
            value={form.client}
            onChange={(e) =>
              handleChange("client", e.target.value)
            }
          >
            {clients.map((client) => (
              <MenuItem key={client.id} value={String(client.id)}>
                {client.clientName}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Category"
            required
            fullWidth
            value={form.category}
            onChange={(e) =>
              handleChange("category", e.target.value)
            }
          >
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="License Type"
            required
            fullWidth
            value={form.licenseType}
            onChange={(e) =>
              handleChange("licenseType", e.target.value)
            }
          >
            {licenseTypes.map((licenseType) => (
              <MenuItem key={licenseType} value={licenseType}>
                {licenseType}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Quantity"
            type="number"
            required
            fullWidth
            value={form.quantity}
            onChange={(e) =>
              handleChange("quantity", e.target.value)
            }
            slotProps={{
              htmlInput: { min: 1, step: 1 },
            }}
          />

          {/* License Information */}

          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <Typography variant="subtitle1" fontWeight={700}>
              License Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="License Key (Optional)"
            fullWidth
            type={showLicenseKey ? "text" : "password"}
            value={form.licenseKey}
            onChange={(e) =>
              handleChange("licenseKey", e.target.value)
            }
            placeholder="Enter software license key"
            autoComplete="new-password"
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowLicenseKey((prev) => !prev)
                      }
                      edge="end"
                      aria-label={
                        showLicenseKey
                          ? "Hide license key"
                          : "Show license key"
                      }
                    >
                      {showLicenseKey ? (
                        <VisibilityOffIcon />
                      ) : (
                        <VisibilityIcon />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <TextField
            select
            label="Status"
            fullWidth
            value={form.status}
            onChange={(e) =>
              handleChange("status", e.target.value)
            }
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              License Key is optional. It is masked by default.
              You can use the eye icon to show or hide it.
            </Alert>
          </Box>

          {/* Purchase Information */}

          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <Typography variant="subtitle1" fontWeight={700}>
              Purchase Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="Purchase Date"
            type="date"
            required
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={form.purchaseDate}
            onChange={(e) =>
              handleChange("purchaseDate", e.target.value)
            }
          />

          <TextField
            label="Expiry Date"
            type="date"
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={form.expiryDate}
            onChange={(e) =>
              handleChange("expiryDate", e.target.value)
            }
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              Expiry Date is optional for Perpetual and Free
              licenses. If an expiry date is entered, software
              status will be calculated automatically as Active
              or Expired. You can also mark software as Inactive.
            </Alert>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={onClose}
          color="inherit"
          disabled={isSubmitting}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Saving..." : "Save Software"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddSoftwareDialog;
