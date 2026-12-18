
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";

import WarningAmberIcon from "@mui/icons-material/WarningAmber";

interface DeleteAssetDialogProps {
  open: boolean;
  assetTag: string;
  assetName: string;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteAssetDialog = ({
  open,
  assetTag,
  assetName,
  onClose,
  onConfirm,
}: DeleteAssetDialogProps) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
    >
      <DialogTitle sx={{ fontWeight: 700 }}>
        Delete Asset
      </DialogTitle>

      <DialogContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            mb: 2,
          }}
        >
          <WarningAmberIcon
            color="error"
            sx={{ fontSize: 42 }}
          />

          <Typography>
            Are you sure you want to delete this asset?
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          <strong>Asset Tag:</strong> {assetTag}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          <strong>Asset Name:</strong> {assetName}
        </Typography>

        <Typography
          variant="body2"
          color="error"
          sx={{ mt: 2 }}
        >
          This action cannot be undone.
        </Typography>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={onClose} variant="outlined">
          Cancel
        </Button>

        <Button
          onClick={onConfirm}
          variant="contained"
          color="error"
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteAssetDialog;
