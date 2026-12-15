
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Grid,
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
    if (asset) {
      setFormData({ ...asset });
    }
  }, [asset]);

  if (!asset) return null;

  const handleChange = (field: keyof DashboardAsset, value: string) => {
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
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Edit Asset</DialogTitle>

      <DialogContent dividers>
        <Grid container spacing={2} sx={{ mt: 0 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Client Name"
              value={formData.client ?? ""}
              onChange={(e) => handleClientChange(e.target.value)}
            >
              {clients.map((client) => (
                <MenuItem key={client.id} value={String(client.id)}>
                  {client.clientName}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Client ID"
              value={formData.client ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Asset Name"
              value={formData.assetName ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Asset Tag"
              value={formData.assetTag ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Serial Number"
              value={formData.serialNumber ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Manufacturer"
              value={formData.manufacturer ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Asset Type"
              value={formData.assetType ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Purchase Date"
              value={formData.purchaseDate ?? ""}
              InputProps={{ readOnly: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Assigned To"
              value={formData.assignedTo ?? ""}
              onChange={(e) => handleChange("assignedTo", e.target.value)}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Asset Status"
              value={formData.status ?? ""}
              onChange={(e) => handleChange("status", e.target.value)}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="assigned">Assigned</MenuItem>
              <MenuItem value="available">Available</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              type="date"
              label="Warranty Start Date"
              value={formData.warrantyStartDate ?? ""}
              onChange={(e) =>
                handleChange("warrantyStartDate", e.target.value)
              }
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="date"
              label="Warranty Expiry Date"
              value={formData.warrantyExpiry ?? ""}
              onChange={(e) =>
                handleChange("warrantyExpiry", e.target.value)
              }
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="Warranty Status"
              value={formData.warrantyStatus ?? "not_available"}
              onChange={(e) =>
                handleChange("warrantyStatus", e.target.value)
              }
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="expired">Expired</MenuItem>
              <MenuItem value="not_available">Not Available</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              select
              fullWidth
              label="ADP Status"
              value={formData.adpStatus ?? "not_available"}
              onChange={(e) => handleChange("adpStatus", e.target.value)}
            >
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="expired">Expired</MenuItem>
              <MenuItem value="not_available">Not Available</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              type="date"
              label="ADP Expiry Date"
              value={formData.adpExpiryDate ?? ""}
              onChange={(e) =>
                handleChange("adpExpiryDate", e.target.value)
              }
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditAssetDialog;
