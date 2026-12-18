
import { useMemo, useState } from "react";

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
  Button,
} from "@mui/material";

import { useAppContext } from "../../context/AppContext";

const Clients = () => {
  const { dashboardClients } = useAppContext();

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Unique Cities
  const cities = useMemo(
    () =>
      Array.from(
        new Set(
          dashboardClients
            .map((client) => client.city)
            .filter((city) => city.trim() !== "")
        )
      ).sort(),
    [dashboardClients]
  );

  // Unique States
  const states = useMemo(
    () =>
      Array.from(
        new Set(
          dashboardClients
            .map((client) => client.state)
            .filter((state) => state.trim() !== "")
        )
      ).sort(),
    [dashboardClients]
  );

  // Search and Filters
  const filteredClients = useMemo(() => {
    return dashboardClients.filter((client) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        client.clientName.toLowerCase().includes(search) ||
        client.clientCode.toLowerCase().includes(search) ||
        client.email.toLowerCase().includes(search);

      const matchesCity =
        cityFilter === "all" || client.city === cityFilter;

      const matchesState =
        stateFilter === "all" || client.state === stateFilter;

      const matchesStatus =
        statusFilter === "all" || client.status === statusFilter;

      return (
        matchesSearch &&
        matchesCity &&
        matchesState &&
        matchesStatus
      );
    });
  }, [
    dashboardClients,
    searchTerm,
    cityFilter,
    stateFilter,
    statusFilter,
  ]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearchTerm("");
    setCityFilter("all");
    setStateFilter("all");
    setStatusFilter("all");
  };

  return (
    <Box>
      {/* Page Heading */}
      <Box sx={{ mb: 1 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Client Management
        </Typography>

        <Typography color="text.secondary">
          Manage and monitor all clients across your IT inventory.
        </Typography>
      </Box>

      {/* Search and Filter Panel */}
      <Paper
        elevation={1}
        sx={{
            p: 2,
            mb: 3,
            borderRadius: 2,
        }}
      >
        {/* Filter Fields */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          {/* Search */}
          <TextField
            placeholder="Search Clients"
            size="small"
            fullWidth
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          {/* City */}
          <TextField
            select
            label="City"
            size="small"
            fullWidth
            value={cityFilter}
            onChange={(e) => setCityFilter(e.target.value)}
          >
            <MenuItem value="all">All Cities</MenuItem>

            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>

          {/* State */}
          <TextField
            select
            label="State"
            size="small"
            fullWidth
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <MenuItem value="all">All States</MenuItem>

            {states.map((state) => (
              <MenuItem key={state} value={state}>
                {state}
              </MenuItem>
            ))}
          </TextField>

          {/* Status */}
          <TextField
            select
            label="Status"
            size="small"
            fullWidth
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}

          >
            <MenuItem value="all">All Statuses</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </Box>

        {/* Filter Summary and Reset */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Showing {filteredClients.length} of {dashboardClients.length} clients
          </Typography>

          <Button
            variant="text"
            onClick={handleResetFilters}
            sx={{
              color: "primary.main",
              fontWeight: 600,
              fontSize: "14",
              textTransform: "none",
              minWidth: 120,
              whiteSpace: "nowrap",
            }}
          >
            Reset Filters
          </Button>
        </Box>
      </Paper>

      {/* Clients Table */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid #e5e7eb",
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 1100 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f6fa" }}>
                <TableCell><strong>Client Code</strong></TableCell>
                <TableCell><strong>Client Name</strong></TableCell>
                <TableCell><strong>Contact Person</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>City</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Created Date</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredClients.length > 0 ? (
                filteredClients.map((client) => (
                  <TableRow key={client.id} hover>
                    <TableCell>{client.clientCode}</TableCell>

                    <TableCell>
                      <Typography sx={{ fontWeight: "medium" }}>
                        {client.clientName}
                      </Typography>
                    </TableCell>

                    <TableCell>{client.contactPerson}</TableCell>
                    <TableCell>{client.email}</TableCell>
                    <TableCell>{client.phone}</TableCell>
                    <TableCell>{client.city}</TableCell>

                    <TableCell>
                      <Chip
                        label={
                          client.status === "active"
                            ? "Active"
                            : "Inactive"
                        }
                        color={
                          client.status === "active"
                            ? "success"
                            : "error"
                        }
                        size="small"
                      />
                    </TableCell>

                    <TableCell>{client.createdDate}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography color="text.secondary" sx={{ py: 2 }}>
                      No clients found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Clients;
