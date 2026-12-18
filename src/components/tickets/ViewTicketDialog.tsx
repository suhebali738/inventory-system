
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

import VisibilityIcon from "@mui/icons-material/Visibility";
import HistoryIcon from "@mui/icons-material/History";
import EditIcon from "@mui/icons-material/Edit";

import type { DashboardTicket } from "../../context/AppContext";

interface ViewTicketDialogProps {
  open: boolean;
  ticket: DashboardTicket | null;
  onClose: () => void;
  onViewHistory: () => void;
  onEdit: () => void;
  canEdit?: boolean;
}

const ViewTicketDialog = ({
  open,
  ticket,
  onClose,
  onViewHistory,
  onEdit,
  canEdit = true,
}: ViewTicketDialogProps) => {
  if (!ticket) return null;

  const Detail = ({
    label,
    value,
  }: {
    label: string;
    value: string;
  }) => (
    <Box>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ fontWeight: 600 }}
      >
        {label}
      </Typography>

      <Typography variant="body2" sx={{ mt: 0.5 }}>
        {value || "—"}
      </Typography>
    </Box>
  );

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle
        sx={{ display: "flex", alignItems: "center", gap: 1 }}
      >
        <VisibilityIcon color="primary" />
        View Ticket - {ticket.ticketId}
      </DialogTitle>

      <DialogContent dividers>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 3,
            py: 1,
          }}
        >
          <Detail label="Ticket ID" value={ticket.ticketId} />

          <Detail label="Client" value={ticket.clientName} />

          <Detail label="Subject" value={ticket.subject} />

          <Detail label="Category" value={ticket.category} />

          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Priority
            </Typography>
            <Box sx={{ mt: 0.5 }}>
              <Chip
                label={ticket.priority}
                size="small"
                color={
                  ticket.priority === "Critical"
                    ? "error"
                    : ticket.priority === "High"
                    ? "warning"
                    : ticket.priority === "Medium"
                    ? "info"
                    : "success"
                }
              />
            </Box>
          </Box>

          <Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Status
            </Typography>
            <Box sx={{ mt: 0.5 }}>
              <Chip
                label={ticket.status}
                size="small"
                color={
                  ticket.status === "Resolved"
                    ? "success"
                    : ticket.status === "Closed"
                    ? "default"
                    : ticket.status === "Open"
                    ? "error"
                    : "warning"
                }
              />
            </Box>
          </Box>

          <Detail label="Assigned To" value={ticket.assignedTo} />

          <Detail label="Created Date" value={ticket.createdDate} />

          <Box sx={{ gridColumn: { sm: "1 / -1" } }}>
            <Divider sx={{ mb: 2 }} />

            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontWeight: 600 }}
            >
              Description
            </Typography>

            <Typography
              variant="body2"
              sx={{
                mt: 1,
                whiteSpace: "pre-wrap",
                overflowWrap: "anywhere",
              }}
            >
              {ticket.description || "—"}
            </Typography>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Button
          variant="outlined"
          startIcon={<HistoryIcon />}
          onClick={onViewHistory}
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
              startIcon={<EditIcon />}
              onClick={onEdit}
            >
              Edit
            </Button>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default ViewTicketDialog;
