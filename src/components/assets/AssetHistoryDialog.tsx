
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  Divider,
} from "@mui/material";

import HistoryIcon from "@mui/icons-material/History";
import PersonIcon from "@mui/icons-material/Person";

import type { AssetHistoryEntry } from "../../context/AppContext";

interface AssetHistoryDialogProps {
  open: boolean;
  assetTag: string;
  history: AssetHistoryEntry[];
  onClose: () => void;
}

const AssetHistoryDialog = ({
  open,
  assetTag,
  history,
  onClose,
}: AssetHistoryDialogProps) => {
  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <HistoryIcon color="primary" />
        Asset History - {assetTag}
      </DialogTitle>

      <DialogContent dividers>
        {history.length > 0 ? (
          <Box>
            {[...history]
              .sort(
                (a, b) =>
                  new Date(b.changedAt).getTime() -
                  new Date(a.changedAt).getTime()
              )
              .map((entry, index) => (
                <Box key={entry.id} sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 1,
                      flexWrap: "wrap",
                      mb: 1,
                    }}
                  >
                    <Chip
                      label={entry.action}
                      color={
                        entry.action === "Asset Created"
                          ? "success"
                          : "primary"
                      }
                      size="small"
                    />

                    <Typography variant="caption" color="text.secondary">
                      {formatDate(entry.changedAt)}
                    </Typography>
                  </Box>

                  {entry.field && (
                    <>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {entry.field}
                      </Typography>

                      <Typography variant="body2" color="text.secondary">
                        {entry.oldValue || "—"} → {entry.newValue || "—"}
                      </Typography>
                    </>
                  )}

                  <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
                    <PersonIcon
                      fontSize="small"
                      color="action"
                      sx={{ mr: 0.5 }}
                    />

                    <Typography variant="caption" color="text.secondary">
                      Changed by: {entry.changedBy}
                    </Typography>
                  </Box>

                  {index !== history.length - 1 && (
                    <Divider sx={{ mt: 2 }} />
                  )}
                </Box>
              ))}
          </Box>
        ) : (
          <Typography color="text.secondary" sx={{ textAlign: "center", py: 4 }}>
            No asset history available.
          </Typography>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} color="inherit">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AssetHistoryDialog;
