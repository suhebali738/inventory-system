
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
} from "@mui/material";

import type { DashboardTicket } from "../../context/AppContext";

interface EditTicketDialogProps {
  open: boolean;
  ticket: DashboardTicket | null;
  onClose: () => void;
  onSave: (
    id: number,
    updatedTicket: Partial<DashboardTicket>
  ) => void;
}

const EditTicketDialog = ({
  open,
  ticket,
  onClose,
  onSave,
}: EditTicketDialogProps) => {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Hardware");

  const [priority, setPriority] = useState<
    DashboardTicket["priority"]
  >("Medium");

  const [status, setStatus] = useState<
    DashboardTicket["status"]
  >("Open");

  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    if (open && ticket) {
      setSubject(ticket.subject);
      setDescription(ticket.description);
      setCategory(ticket.category);
      setPriority(ticket.priority);
      setStatus(ticket.status);
      setAssignedTo(ticket.assignedTo);
    }
  }, [open, ticket]);

  const handleSave = () => {
    if (!ticket || !subject.trim() || !description.trim()) {
      return;
    }

    onSave(ticket.id, {
      subject: subject.trim(),
      description: description.trim(),
      category,
      priority,
      status,
      assignedTo: assignedTo.trim() || "Unassigned",
    });

    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>Edit Ticket - {ticket?.ticketId}</DialogTitle>

      <DialogContent dividers>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1fr 1fr",
            },
            gap: 2,
            pt: 1,
          }}
        >
          <TextField
            label="Ticket ID"
            value={ticket?.ticketId || ""}
            fullWidth
            disabled
          />

          <TextField
            label="Client"
            value={ticket?.clientName || ""}
            fullWidth
            disabled
          />

          <TextField
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            disabled
          />

          <TextField
            select
            label="Category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            fullWidth
          >
            {[
              "Hardware",
              "Software",
              "Network",
              "Email",
              "Security",
              "Other",
            ].map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Priority"
            value={priority}
            onChange={(e) =>
              setPriority(
                e.target.value as DashboardTicket["priority"]
              )
            }
            fullWidth
          >
            {["Low", "Medium", "High", "Critical"].map(
              (item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              )
            )}
          </TextField>

          <TextField
            select
            label="Status"
            value={status}
            onChange={(e) =>
              setStatus(
                e.target.value as DashboardTicket["status"]
              )
            }
            fullWidth
          >
            {[
              "Open",
              "In Progress",
              "Pending",
              "Resolved",
              "Closed",
            ].map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Assigned To"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            fullWidth
            placeholder="Enter technician name"
          />

          <TextField
            label="Created Date"
            value={ticket?.createdDate || ""}
            fullWidth
            disabled
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            disabled
            multiline
            minRows={4}
            sx={{ gridColumn: { sm: "1 / -1" } }}
          />
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} color="inherit">
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSave}
          disabled={!subject.trim() || !description.trim()}
        >
          Save Changes
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditTicketDialog;
