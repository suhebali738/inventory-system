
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

import type {
  DashboardClient,
  DashboardTicket,
} from "../../data/dashboardData";

interface AddTicketDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (ticket: Omit<DashboardTicket, "id">) => void;
  clients: DashboardClient[];
  nextTicketId: string;
}

const AddTicketDialog = ({
  open,
  onClose,
  onSave,
  clients,
  nextTicketId,
}: AddTicketDialogProps) => {
  const [client, setClient] = useState("");
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Hardware");
  const [priority, setPriority] = useState<
    "Low" | "Medium" | "High" | "Critical"
  >("Medium");
  const [assignedTo, setAssignedTo] = useState("");

  useEffect(() => {
    if (open) {
      setClient("");
      setSubject("");
      setDescription("");
      setCategory("Hardware");
      setPriority("Medium");
      setAssignedTo("");
    }
  }, [open]);

  const handleSave = () => {
    const selectedClient = clients.find(
      (item) => item.id === Number(client)
    );

    if (!selectedClient || !subject.trim() || !description.trim()) {
      return;
    }

    const newTicket: Omit<DashboardTicket, "id"> = {
      ticketId: nextTicketId,
      client: selectedClient.id,
      clientName: selectedClient.clientName,
      subject: subject.trim(),
      description: description.trim(),
      category,
      priority,
      assignedTo: assignedTo.trim() || "Unassigned",
      status: "Open",
      createdDate: new Date().toISOString().split("T")[0],
    };

    onSave(newTicket);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
    >
      <DialogTitle>Create New Ticket</DialogTitle>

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
            value={nextTicketId}
            fullWidth
            disabled
          />

          <TextField
            select
            label="Client"
            value={client}
            onChange={(e) => setClient(e.target.value)}
            fullWidth
            required
          >
            {clients
              .filter((item) => item.status === "active")
              .map((item) => (
                <MenuItem
                  key={item.id}
                  value={String(item.id)}
                >
                  {item.clientName}
                </MenuItem>
              ))}
          </TextField>

          <TextField
            label="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            required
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
                e.target.value as
                  | "Low"
                  | "Medium"
                  | "High"
                  | "Critical"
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
            label="Assigned To"
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            fullWidth
            placeholder="Enter technician name"
          />

          <TextField
            label="Status"
            value="Open"
            fullWidth
            disabled
          />

          <TextField
            label="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            fullWidth
            required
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
          disabled={
            !client ||
            !subject.trim() ||
            !description.trim()
          }
        >
          Save Ticket
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AddTicketDialog;
