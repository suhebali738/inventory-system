
import { useEffect, useState } from "react";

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

import type {
  DashboardAsset,
  DashboardClient,
} from "../../data/dashboardData";

interface EditAssetDialogProps {
  open: boolean;
  asset: DashboardAsset | null;
  clients: DashboardClient[];
  onClose: () => void;
  onSave: (id: number, updatedAsset: Partial<DashboardAsset>) => void;
}

const EditAssetDialog = ({
  open,
  asset,
  clients,
  onClose,
  onSave,
}: EditAssetDialogProps) => {
  const [formData, setFormData] = useState<Partial<DashboardAsset>>({});

  useEffect(() => {
    if (open && asset) {
      setFormData({ ...asset });
    }
  }, [open, asset]);

  if (!asset) return null;

  const handleChange = (
    field: keyof DashboardAsset,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleClientChange = (clientId: string) => {
    const selectedClient = clients.find(
      (client) => String(client.id) === clientId
    );

    setFormData((prev) => ({
      ...prev,
      client: clientId,
      clientName: selectedClient?.clientName ?? "",
    }));
  };

  const handleSave = () => {
    onSave(asset.id, formData);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Edit Asset
      </DialogTitle>

      <DialogContent dividers>
        <Box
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
          {/* Asset Information */}

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              Asset Information
            </Typography>
            <Divider sx={{ mt: 1 }} />
          </Box>

          <TextField
            select
            label="Client Name"
            required
            fullWidth
            value={formData.client ?? ""}
            onChange={(e) => handleClientChange(e.target.value)}
          >
            {clients.map((client) => (
              <MenuItem key={client.id} value={String(client.id)}>
                {client.clientName}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Client ID"
            fullWidth
            value={formData.client ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            label="Asset Name"
            fullWidth
            value={formData.assetName ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            label="Asset Tag"
            fullWidth
            value={formData.assetTag ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            label="Manufacturer"
            fullWidth
            value={formData.manufacturer ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            label="Serial Number"
            fullWidth
            value={formData.serialNumber ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            label="Asset Type"
            fullWidth
            value={formData.assetType ?? ""}
            slotProps={{ input: { readOnly: true } }}
          />

          <TextField
            select
            label="Asset Status"
            fullWidth
            value={formData.status ?? "available"}
            onChange={(e) => handleChange("status", e.target.value)}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="assigned">Assigned</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
            <MenuItem value="repair">In Repair</MenuItem>
            <MenuItem value="retired">Retired</MenuItem>
          </TextField>

          <TextField
            label="Assigned To"
            fullWidth
            value={formData.assignedTo ?? ""}
            onChange={(e) => handleChange("assignedTo", e.target.value)}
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
            fullWidth
            value={formData.purchaseDate ?? ""}
            slotProps={{
              input: { readOnly: true },
              inputLabel: { shrink: true },
            }}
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
            value={formData.warrantyStartDate ?? ""}
            onChange={(e) =>
              handleChange("warrantyStartDate", e.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            label="Warranty Expiry Date"
            type="date"
            fullWidth
            value={formData.warrantyExpiry ?? ""}
            onChange={(e) =>
              handleChange("warrantyExpiry", e.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            select
            label="Warranty Status"
            fullWidth
            value={formData.warrantyStatus ?? "not_available"}
            onChange={(e) =>
              handleChange("warrantyStatus", e.target.value)
            }
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="expired">Expired</MenuItem>
            <MenuItem value="not_available">Not Available</MenuItem>
          </TextField>

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              Leave warranty dates blank if the information
              is unavailable. Warranty status can be updated
              separately.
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
            select
            label="ADP Status"
            fullWidth
            value={formData.adpStatus ?? "not_available"}
            onChange={(e) =>
              handleChange("adpStatus", e.target.value)
            }
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="expired">Expired</MenuItem>
            <MenuItem value="not_available">Not Available</MenuItem>
          </TextField>

          <TextField
            label="ADP Expiry Date"
            type="date"
            fullWidth
            value={formData.adpExpiryDate ?? ""}
            onChange={(e) =>
              handleChange("adpExpiryDate", e.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <Box sx={{ gridColumn: "1 / -1" }}>
            <Alert severity="info">
              Update the ADP status and expiry date if protection
              details have changed.
            </Alert>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditAssetDialog;
