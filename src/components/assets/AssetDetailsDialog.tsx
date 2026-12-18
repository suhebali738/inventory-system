
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Grid,
  Divider,
  Chip,
} from "@mui/material";

import type { DashboardAsset } from "../../data/dashboardData";
import HistoryIcon from "@mui/icons-material/History";

interface AssetDetailsDialogProps {
  open: boolean;
  asset: DashboardAsset | null;
  onClose: () => void;
  onEdit: (asset: DashboardAsset) => void;
  onViewHistory: (asset: DashboardAsset) => void;
  canEdit?: boolean;
}

const formatStatus = (status?: string) => {
  if (!status || status === "not_available") {
    return "Not Available";
  }

  return status.replace(/_/g, " ").replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );
};

const getStatusColor = (
  status?: string
): "success" | "error" | "warning" | "default" => {
  if (!status || status === "not_available") return "default";

  switch (status.toLowerCase()) {
    case "active":
    case "available":
    case "assigned":
      return "success";

    case "expired":
    case "inactive":
      return "error";

    default:
      return "warning";
  }
};

const formatDate = (date?: string) => {
  if (!date || date === "not_available") return "Not Available";

  const parsedDate = new Date(date);

  if (isNaN(parsedDate.getTime())) return date;

  return parsedDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const AssetDetailsDialog = ({
  open,
  asset,
  onClose,
  onEdit,
  onViewHistory,
  canEdit = true,
}: AssetDetailsDialogProps) => {
  if (!asset) return null;

  const DetailItem = ({
    label,
    value,
  }: {
    label: string;
    value?: string | number;
  }) => (
    <Box sx={{ mb: 2 }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>

      <Typography variant="body1" sx={{ fontWeight: 600 }}>
        {value || "Not Available"}
      </Typography>
    </Box>
  );

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle sx={{ fontWeight: 700 }}>
        Asset Details - {asset.assetTag}
      </DialogTitle>

      <DialogContent dividers>
        {/* Asset Identification */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Asset Identification
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Asset Tag" value={asset.assetTag} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Asset Name" value={asset.assetName} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Serial Number" value={asset.serialNumber} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Manufacturer" value={asset.manufacturer} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              label="Asset Type"
              value={
                asset.assetType.charAt(0).toUpperCase() +
                asset.assetType.slice(1).toLowerCase()
              }
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="caption" color="text.secondary">
              Asset Status
            </Typography>

            <Box>
              <Chip
                label={formatStatus(asset.status)}
                color={getStatusColor(asset.status)}
                size="small"
              />
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Client Information */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Client & Assignment Information
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Client Name" value={asset.clientName} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Client ID" value={asset.client} />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem label="Assigned To" value={asset.assignedTo} />
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Purchase Information */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Purchase Information
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              label="Purchase Date"
              value={formatDate(asset.purchaseDate)}
            />
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Warranty Information */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Warranty Information
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              label="Warranty Start Date"
              value={formatDate(asset.warrantyStartDate)}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              label="Warranty Expiry Date"
              value={formatDate(asset.warrantyExpiry)}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="caption" color="text.secondary">
              Warranty Status
            </Typography>

            <Box>
              <Chip
                label={formatStatus(asset.warrantyStatus)}
                color={getStatusColor(asset.warrantyStatus)}
                size="small"
              />
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* ADP Information */}
        <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
          Accidental Damage Protection (ADP)
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <DetailItem
              label="ADP Expiry Date"
              value={formatDate(asset.adpExpiryDate)}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography variant="caption" color="text.secondary">
              ADP Status
            </Typography>

            <Box>
              <Chip
                label={formatStatus(asset.adpStatus)}
                color={getStatusColor(asset.adpStatus)}
                size="small"
              />
            </Box>
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Button
          variant="outlined"
          startIcon={<HistoryIcon />}
          onClick={() => onViewHistory(asset)}
        >
          View History
        </Button>

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button onClick={onClose} color="inherit">
            Close
          </Button>

          {canEdit && (
            <Button
              variant="contained"
              onClick={() => onEdit(asset)}
            >
              Edit
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default AssetDetailsDialog;
