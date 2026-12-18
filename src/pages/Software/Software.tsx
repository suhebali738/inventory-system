import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import AddSoftwareDialog from "../../components/software/AddSoftwareDialog";
import { useAppContext } from "../../context/AppContext";

const getTodayDate = () => {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const getSoftwareStatus = (
  status: string,
  expiryDate: string,
  today: string
) => {
  const normalizedStatus = status.toLowerCase();

  if (normalizedStatus === "inactive" || normalizedStatus === "expired") {
    return normalizedStatus;
  }

  return expiryDate && expiryDate < today ? "expired" : normalizedStatus;
};

const getStatusColor = (
  status: string
): "success" | "error" | "warning" | "default" => {
  switch (status) {
    case "active":
      return "success";
    case "expired":
      return "error";
    case "inactive":
      return "default";
    default:
      return "warning";
  }
};

const formatDate = (date: string) => {
  if (!date) {
    return "No expiry";
  }

  const parsedDate = new Date(`${date}T00:00:00`);
  return Number.isNaN(parsedDate.getTime())
    ? date
    : parsedDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
};

const formatLabel = (value: string) =>
  value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());

const Software = () => {
  const {
    dashboardSoftware,
    addSoftware,
    nextSoftwareId,
    dashboardClients,
    can,
  } = useAppContext();
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [licenseTypeFilter, setLicenseTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const today = getTodayDate();

  const clients = useMemo(
    () =>
      Array.from(
        new Set(dashboardSoftware.map((software) => software.clientName))
      ).sort(),
    [dashboardSoftware]
  );

  const categories = useMemo(
    () =>
      Array.from(
        new Set(dashboardSoftware.map((software) => software.category))
      ).sort(),
    [dashboardSoftware]
  );

  const licenseTypes = useMemo(
    () =>
      Array.from(
        new Set(dashboardSoftware.map((software) => software.licenseType))
      ).sort(),
    [dashboardSoftware]
  );

  const statuses = useMemo(
    () =>
      Array.from(
        new Set(
          dashboardSoftware.map((software) =>
            getSoftwareStatus(software.status, software.expiryDate, today)
          )
        )
      ).sort(),
    [dashboardSoftware, today]
  );

  const filteredSoftware = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return dashboardSoftware.filter((software) => {
      const status = getSoftwareStatus(
        software.status,
        software.expiryDate,
        today
      );
      const matchesSearch =
        software.softwareName.toLowerCase().includes(search) ||
        software.clientName.toLowerCase().includes(search) ||
        software.category.toLowerCase().includes(search);
      const matchesClient =
        clientFilter === "all" || software.clientName === clientFilter;
      const matchesCategory =
        categoryFilter === "all" || software.category === categoryFilter;
      const matchesLicenseType =
        licenseTypeFilter === "all" ||
        software.licenseType === licenseTypeFilter;
      const matchesStatus = statusFilter === "all" || status === statusFilter;

      return (
        matchesSearch &&
        matchesClient &&
        matchesCategory &&
        matchesLicenseType &&
        matchesStatus
      );
    });
  }, [
    dashboardSoftware,
    searchTerm,
    clientFilter,
    categoryFilter,
    licenseTypeFilter,
    statusFilter,
    today,
  ]);

  const handleResetFilters = () => {
    setSearchTerm("");
    setClientFilter("all");
    setCategoryFilter("all");
    setLicenseTypeFilter("all");
    setStatusFilter("all");
  };

  const handleAddSoftware = (software: Parameters<typeof addSoftware>[0]) => {
    addSoftware(software);
    setSearchTerm("");
    setClientFilter("all");
    setCategoryFilter("all");
    setLicenseTypeFilter("all");
    setStatusFilter("all");
    setAddDialogOpen(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Software Management
          </Typography>
          <Typography color="text.secondary">
            Manage software products, licenses, and expiry details.
          </Typography>
        </Box>
        {can("software:manage") && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddDialogOpen(true)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Add Software
          </Button>
        )}
      </Box>

      <Paper elevation={1} sx={{ p: 2, mb: 3, borderRadius: 2 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, minmax(0, 1fr))",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <TextField
            label="Search Software"
            placeholder="Software, client, or category..."
            size="small"
            fullWidth
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <TextField
            select
            label="Client"
            size="small"
            fullWidth
            value={clientFilter}
            onChange={(event) => setClientFilter(event.target.value)}
          >
            <MenuItem value="all">All Clients</MenuItem>
            {clients.map((client) => (
              <MenuItem key={client} value={client}>
                {client}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Category"
            size="small"
            fullWidth
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="License Type"
            size="small"
            fullWidth
            value={licenseTypeFilter}
            onChange={(event) => setLicenseTypeFilter(event.target.value)}
          >
            <MenuItem value="all">All License Types</MenuItem>
            {licenseTypes.map((licenseType) => (
              <MenuItem key={licenseType} value={licenseType}>
                {licenseType}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Status"
            size="small"
            fullWidth
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            sx={{
              gridColumn: { xs: "auto", lg: "span 1" },
            }}
          >
            <MenuItem value="all">All Statuses</MenuItem>
            {statuses.map((status) => (
              <MenuItem key={status} value={status}>
                {formatLabel(status)}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
            mt: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Showing {filteredSoftware.length} of {dashboardSoftware.length}{" "}
            software records
          </Typography>
          <Button
            variant="text"
            onClick={handleResetFilters}
            sx={{
              color: "primary.main",
              fontWeight: 600,
              textTransform: "none",
              whiteSpace: "nowrap",
            }}
          >
            Reset Filters
          </Button>
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid #e5e7eb",
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 1050 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f6fa" }}>
                <TableCell><strong>Software ID</strong></TableCell>
                <TableCell><strong>Software Name</strong></TableCell>
                <TableCell><strong>Client</strong></TableCell>
                <TableCell><strong>Category</strong></TableCell>
                <TableCell><strong>License Type</strong></TableCell>
                <TableCell><strong>Quantity</strong></TableCell>
                <TableCell><strong>Purchase Date</strong></TableCell>
                <TableCell><strong>Expiry Date</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredSoftware.length > 0 ? (
                filteredSoftware.map((software) => {
                  const status = getSoftwareStatus(
                    software.status,
                    software.expiryDate,
                    today
                  );

                  return (
                    <TableRow key={software.id} hover>
                      <TableCell>{software.id}</TableCell>
                      <TableCell>
                        <Typography fontWeight={600}>
                          {software.softwareName}
                        </Typography>
                      </TableCell>
                      <TableCell>{software.clientName}</TableCell>
                      <TableCell>{software.category}</TableCell>
                      <TableCell>{software.licenseType}</TableCell>
                      <TableCell>{software.quantity}</TableCell>
                      <TableCell>{formatDate(software.purchaseDate)}</TableCell>
                      <TableCell>
                        {software.expiryDate
                          ? formatDate(software.expiryDate)
                          : "No expiry"}
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={formatLabel(status)}
                          color={getStatusColor(status)}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    <Typography color="text.secondary" py={2}>
                      No software found. Try adjusting the filters or add a
                      software record.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {can("software:manage") && (
        <AddSoftwareDialog
          open={addDialogOpen}
          onClose={() => setAddDialogOpen(false)}
          onSave={handleAddSoftware}
          nextSoftwareId={nextSoftwareId}
          existingSoftware={dashboardSoftware}
          clients={dashboardClients}
        />
      )}
    </Box>
  );
};

export default Software;
