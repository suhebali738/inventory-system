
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
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import type { DashboardAsset } from "../../data/dashboardData";

interface AddAssetDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (asset: Omit<DashboardAsset, "id">) => void;
  nextAssetTag: string;
  existingAssets: DashboardAsset[];
  clients: {
    id: number;
    clientName: string;
  }[];
}

const initialForm = {
  assetName: "",
  assetTag: "",
  serialNumber: "",
  manufacturer: "",
  client: "",
  clientName: "",
  assetType: "",
  status: "available",
  assignedTo: "Unassigned",
  purchaseDate: "",
  warrantyStartDate: "",
  warrantyExpiry: "",
  adpExpiryDate: "",
};


const manufacturers = [
  "Dell",
  "HP",
  "Lenovo",
  "Cisco",
  "Fortinet",
  "Acer",
  "ASUS",
  "Apple",
  "Other",
];

const AddAssetDialog = ({
  open,
  onClose,
  onSave,
  nextAssetTag,
  existingAssets,
  clients,
}: AddAssetDialogProps) => {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitLock = useRef(false);

  useEffect(() => {
    if (open) {
      setForm({
        ...initialForm,
        assetTag: nextAssetTag,
      });
      setError("");
      setIsSubmitting(false);
      submitLock.current = false;
    }
  }, [open, nextAssetTag]);

  const handleChange = (field: string, value: string) => {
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
      !form.assetName.trim() ||
      !form.manufacturer ||
      !form.serialNumber.trim() ||
      !form.client ||
      !form.assetType ||
      !form.purchaseDate
    ) {
      setError(
        "Please fill in all required fields, including Manufacturer and Serial Number."
      );
      return;
    }

    // 2. Get today's date in local YYYY-MM-DD format
    const now = new Date();
    const today = [
      now.getFullYear(),
      String(now.getMonth() + 1).padStart(2, "0"),
      String(now.getDate()).padStart(2, "0"),
    ].join("-");

    // 3. Purchase date validation
    if (form.purchaseDate > today) {
      setError("Purchase Date cannot be in the future.");
      return;
    }


    // 5. Warranty Expiry Date validation
    if (
      form.warrantyExpiry &&
      form.warrantyExpiry < form.purchaseDate
    ) {
      setError(
        "Warranty Expiry Date cannot be earlier than Purchase Date."
      );
      return;
    }

    if (
      form.warrantyStartDate &&
      form.warrantyExpiry &&
      form.warrantyExpiry < form.warrantyStartDate
    ) {
      setError(
        "Warranty Expiry Date cannot be earlier than Warranty Start Date."
      );
      return;
    }

    // 6. ADP Expiry Date validation
    if (
      form.adpExpiryDate &&
      form.adpExpiryDate < form.purchaseDate
    ) {
      setError(
        "ADP Expiry Date cannot be earlier than Purchase Date."
      );
      return;
    }

    // 7. Validate selected client
    const selectedClient = clients.find(
      (client) => String(client.id) === form.client
    );

    if (!selectedClient) {
      setError("Please select a valid client.");
      return;
    }

    // 8. Duplicate Asset Tag validation
    const normalizedAssetTag = form.assetTag.trim().toLowerCase();

    const duplicateAssetTag = existingAssets.some(
      (asset) =>
        asset.assetTag.trim().toLowerCase() === normalizedAssetTag
    );

    if (duplicateAssetTag) {
      setError(
        "This Asset Tag is already registered. Please use a unique Asset Tag."
      );
      return;
    }

    // 9. Duplicate Serial Number validation
    const normalizedSerial = form.serialNumber.trim().toLowerCase();

    const duplicateSerial = existingAssets.some(
      (asset) =>
        asset.serialNumber?.trim().toLowerCase() === normalizedSerial
    );

    if (duplicateSerial) {
      setError(
        "This Serial Number is already registered. Please enter a unique Serial Number."
      );
      return;
    }

    // 10. Calculate Warranty Status
    const warrantyStatus:
      | "active"
      | "expired"
      | "not_available" =
      !form.warrantyExpiry
        ? "not_available"
        : form.warrantyExpiry < today
          ? "expired"
          : "active";

    // 11. Calculate ADP Status
    const adpStatus:
      | "active"
      | "expired"
      | "not_available" =
      !form.adpExpiryDate
        ? "not_available"
        : form.adpExpiryDate < today
          ? "expired"
          : "active";

    // 12. Prepare new asset
    const newAsset: Omit<DashboardAsset, "id"> = {
      ...form,
      assetName: form.assetName.trim(),
      assetTag: form.assetTag.trim(),
      serialNumber: form.serialNumber.trim(),
      manufacturer: form.manufacturer.trim(),
      assignedTo: form.assignedTo.trim() || "Unassigned",
      clientName: selectedClient.clientName,
      warrantyStatus,
      adpStatus,
    };

    // 13. Save asset
    submitLock.current = true;
    setIsSubmitting(true);

    try {
      onSave(newAsset);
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
      <DialogTitle sx={{ fontWeight: 700 }}>
        Add New Asset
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

          {/* Asset Information */}

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Asset Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="Asset Name"
            required
            fullWidth
            value={form.assetName}
            onChange={(e) =>
              handleChange("assetName", e.target.value)
            }
            placeholder="e.g. Dell Latitude 5450"
          />

          <TextField
            label="Asset Tag"
            fullWidth
            value={form.assetTag}
            slotProps={{
              input: { readOnly: true },
            }}
          />

          <TextField
            select
            label="Manufacturer"
            required
            fullWidth
            value={form.manufacturer}
            onChange={(e) =>
              handleChange("manufacturer", e.target.value)
            }
          >
            {manufacturers.map((manufacturer) => (
              <MenuItem
                key={manufacturer}
                value={manufacturer}
              >
                {manufacturer}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Serial Number"
            required
            fullWidth
            value={form.serialNumber}
            onChange={(e) =>
              handleChange("serialNumber", e.target.value)
            }
            placeholder="Enter manufacturer's serial number"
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
            label="Asset Type"
            required
            fullWidth
            value={form.assetType}
            onChange={(e) =>
              handleChange("assetType", e.target.value)
            }
          >
            <MenuItem value="laptop">Laptop</MenuItem>
            <MenuItem value="desktop">Desktop</MenuItem>
            <MenuItem value="server">Server</MenuItem>
            <MenuItem value="network">Network</MenuItem>
            <MenuItem value="printer">Printer</MenuItem>
          </TextField>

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
            <MenuItem value="assigned">Assigned</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="repair">In Repair</MenuItem>
            <MenuItem value="retired">Retired</MenuItem>
          </TextField>

          <TextField
            label="Assigned To"
            fullWidth
            value={form.assignedTo}
            onChange={(e) =>
              handleChange("assignedTo", e.target.value)
            }
          />

          {/* Purchase Information */}

          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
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

          {/* Warranty Information */}

          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Warranty Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="Warranty Start Date"
            type="date"
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={form.warrantyStartDate}
            onChange={(e) =>
              handleChange("warrantyStartDate", e.target.value)
            }
          />

          <TextField
            label="Warranty Expiry Date"
            type="date"
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={form.warrantyExpiry}
            onChange={(e) =>
              handleChange("warrantyExpiry", e.target.value)
            }
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              Leave warranty dates blank if the information
              is unavailable. Warranty status will then show
              Not Available.
            </Alert>
          </Box>

          {/* ADP Information */}

          <Box sx={{ gridColumn: "1 / -1", mt: 1 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Accidental Damage Protection (ADP)
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            label="ADP Expiry Date"
            type="date"
            fullWidth
            slotProps={{
              inputLabel: { shrink: true },
            }}
            value={form.adpExpiryDate}
            onChange={(e) =>
              handleChange("adpExpiryDate", e.target.value)
            }
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              Enter the ADP expiry date if protection is
              confirmed. Leave it blank if ADP information
              is unavailable.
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
          {isSubmitting ? "Saving..." : "Save Asset"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddAssetDialog;
