import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  MenuItem,
} from "@mui/material";

import ViewTicketDialog from "../../components/tickets/ViewTicketDialog";
import VisibilityIcon from "@mui/icons-material/Visibility";
import TicketHistoryDialog from "../../components/tickets/TicketHistoryDialog";
import EditTicketDialog from "../../components/tickets/EditTicketDialog";
import AddTicketDialog from "../../components/tickets/AddTicketDialog";
import type { DashboardTicket } from "../../context/AppContext";
import { useAppContext } from "../../context/AppContext";
import { useState } from "react";
import { Button } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
const getPriorityColor = (priority: string) => {
  switch (priority.toLowerCase()) {
    case "critical":
      return "error";
    case "high":
      return "warning";
    case "medium":
      return "info";
    case "low":
      return "success";
    default:
      return "default";
  }
};

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "open":
      return "error";
    case "in progress":
      return "warning";
    case "resolved":
      return "success";
    case "closed":
      return "default";
    default:
      return "info";
  }
};

const Tickets = () => {
  const {
    dashboardTickets,
    dashboardClients,
    ticketHistory,
    addTicket,
    updateTicket,
    nextTicketId,
    can,
  } = useAppContext();
  const [searchTerm, setSearchTerm] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const [isAddTicketOpen, setIsAddTicketOpen] = useState(false);
  const [isEditTicketOpen, setIsEditTicketOpen] = useState(false);

  const [selectedTicket, setSelectedTicket] =
    useState<DashboardTicket | null>(null);

  const [isHistoryOpen, setIsHistoryOpen] = useState(false);  
  const [isViewTicketOpen, setIsViewTicketOpen] = useState(false);

  const handleAddTicket = (
    newTicket: Omit<DashboardTicket, "id">
  ) => {
    addTicket(newTicket);
    setIsAddTicketOpen(false);
  };

  const handleEditTicket = (
    id: number,
    updatedTicket: Partial<DashboardTicket>
  ) => {
    updateTicket(id, updatedTicket);

    setIsEditTicketOpen(false);
    setSelectedTicket(null);
  };

  const handleOpenViewTicket = (ticket: DashboardTicket) => {
    setSelectedTicket(ticket);
    setIsViewTicketOpen(true);
  };

  const filteredTickets = dashboardTickets.filter((ticket) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      ticket.ticketId.toLowerCase().includes(search) ||
      ticket.clientName.toLowerCase().includes(search) ||
      ticket.subject.toLowerCase().includes(search) ||
      ticket.assignedTo.toLowerCase().includes(search);

    const matchesClient =
      clientFilter === "all" || ticket.clientName === clientFilter;

    const normalizedStatus = ticket.status
      .toLowerCase()
      .replace(/_/g, " ");

    const matchesStatus =
      statusFilter === "all" || normalizedStatus === statusFilter;

    const matchesPriority =
      priorityFilter === "all" ||
      ticket.priority.toLowerCase() === priorityFilter;

    return (
      matchesSearch &&
      matchesClient &&
      matchesStatus &&
      matchesPriority
    );
  });

  const uniqueClients = Array.from(
    new Set(dashboardTickets.map((ticket) => ticket.clientName))
  );

  return (
    <Box>
      {/* Page Header */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 700 }}>
            Tickets Management
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage and track support tickets across all clients.
          </Typography>
        </Box>

        {can("tickets:create") && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsAddTicketOpen(true)}
          >
            Create Ticket
          </Button>
        )}
      </Box>
      {/* Search and Filters */}
      <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Box
            sx={{
            display: "grid",
            gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                lg: "repeat(4, 1fr)",
            },
            gap: 2,
            }}
        >
            <TextField
            label="Search Tickets"
            placeholder="Ticket ID, client, subject..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            />

            <TextField
            select
            label="Client"
            size="small"
            value={clientFilter}
            onChange={(e) => setClientFilter(e.target.value)}
            >
            <MenuItem value="all">All Clients</MenuItem>
            {uniqueClients.map((client) => (
                <MenuItem key={client} value={client}>
                {client}
                </MenuItem>
            ))}
            </TextField>

            <TextField
            select
            label="Status"
            size="small"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            >
            <MenuItem value="all">All Statuses</MenuItem>
            <MenuItem value="open">Open</MenuItem>
            <MenuItem value="in progress">In Progress</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="resolved">Resolved</MenuItem>
            <MenuItem value="closed">Closed</MenuItem>
            </TextField>

            <TextField
            select
            label="Priority"
            size="small"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            >
            <MenuItem value="all">All Priorities</MenuItem>
            <MenuItem value="critical">Critical</MenuItem>
            <MenuItem value="high">High</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="low">Low</MenuItem>
            </TextField>
        </Box>

        <Box
            sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
            }}
        >
            <Typography variant="body2" color="text.secondary">
            Showing {filteredTickets.length} of {dashboardTickets.length} tickets
            </Typography>

            <Typography
            component="span"
            onClick={() => {
                setSearchTerm("");
                setClientFilter("all");
                setStatusFilter("all");
                setPriorityFilter("all");
            }}
            sx={{
                color: "primary.main",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: 600,
            }}
            >
            Reset Filters
            </Typography>
        </Box>
      </Paper>

      {/* Tickets Table */}
      <Paper elevation={1} sx={{ borderRadius: 2 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><strong>Ticket ID</strong></TableCell>
                <TableCell><strong>Client</strong></TableCell>
                <TableCell><strong>Subject</strong></TableCell>
                <TableCell><strong>Priority</strong></TableCell>
                <TableCell><strong>Assigned To</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Created Date</strong></TableCell>
                <TableCell><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredTickets.length > 0 ? (
                filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id} hover>
                    <TableCell>{ticket.ticketId}</TableCell>
                    <TableCell>{ticket.clientName}</TableCell>
                    <TableCell>{ticket.subject}</TableCell>
                    <TableCell>
                      <Chip
                        label={ticket.priority.toUpperCase()}
                        color={getPriorityColor(ticket.priority)}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>{ticket.assignedTo}</TableCell>
                    <TableCell>
                      <Chip
                        label={ticket.status.replace("_", " ").toUpperCase()}
                        color={getStatusColor(ticket.status.replace("_", " "))}
                        size="small"
                        variant="filled"
                      />
                    </TableCell>
                    <TableCell>{ticket.createdDate}</TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleOpenViewTicket(ticket)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    No tickets available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
      {/* Create Ticket Dialog */}
      {can("tickets:create") && (
        <AddTicketDialog
          open={isAddTicketOpen}
          onClose={() => setIsAddTicketOpen(false)}
          onSave={handleAddTicket}
          clients={dashboardClients}
          nextTicketId={nextTicketId}
        />
      )}
      {can("tickets:update") && (
        <EditTicketDialog
          open={isEditTicketOpen}
          ticket={selectedTicket}
          onClose={() => {
            setIsEditTicketOpen(false);
            setSelectedTicket(null);
          }}
          onSave={handleEditTicket}
        />
      )}
      <ViewTicketDialog
        open={isViewTicketOpen}
        ticket={selectedTicket}
        canEdit={can("tickets:update")}
        onClose={() => setIsViewTicketOpen(false)}
        onViewHistory={() => setIsHistoryOpen(true)}
        onEdit={() => {
          setIsViewTicketOpen(false);
          setIsEditTicketOpen(true);
        }}
      />

      <TicketHistoryDialog
        open={isHistoryOpen}
        ticketId={selectedTicket?.ticketId || ""}
        history={ticketHistory.filter(
          (entry) => entry.ticketRecordId === selectedTicket?.id
        )}
        onClose={() => setIsHistoryOpen(false)}
      />
    </Box>
  );
};

export default Tickets;