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

type LicenseStatus = "active" | "expiring soon" | "expired" | "inactive";

const getDaysUntilExpiry = (expiryDate: string, today: string) => {
  if (!expiryDate) {
    return null;
  }

  const expiry = new Date(`${expiryDate}T00:00:00`);
  const currentDate = new Date(`${today}T00:00:00`);

  if (Number.isNaN(expiry.getTime())) {
    return null;
  }

  return Math.ceil(
    (expiry.getTime() - currentDate.getTime()) / (1000 * 60 * 60 * 24)
  );
};

const getLicenseStatus = (
  status: string,
  expiryDate: string,
  today: string
): LicenseStatus => {
  const normalizedStatus = status.toLowerCase();

  if (normalizedStatus === "inactive") {
    return "inactive";
  }

  if (normalizedStatus === "expired") {
    return "expired";
  }

  const daysUntilExpiry = getDaysUntilExpiry(expiryDate, today);

  if (daysUntilExpiry !== null && daysUntilExpiry < 0) {
    return "expired";
  }

  if (daysUntilExpiry !== null && daysUntilExpiry <= 30) {
    return "expiring soon";
  }

  return "active";
};

const getStatusColor = (
  status: LicenseStatus
): "success" | "warning" | "error" | "default" => {
  switch (status) {
    case "active":
      return "success";
    case "expiring soon":
      return "warning";
    case "expired":
      return "error";
    case "inactive":
      return "default";
    default:
      return "default";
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
  value.replace(/\b\w/g, (letter) => letter.toUpperCase());

const getTodayDate = () => {
  const today = new Date();
  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const Licenses = () => {
  const {
    dashboardSoftware,
    addSoftware,
    nextSoftwareId,
    dashboardClients,
    can,
  } = useAppContext();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [licenseTypeFilter, setLicenseTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const today = getTodayDate();

  const clientOptions = useMemo(
    () =>
      Array.from(
        new Set(dashboardSoftware.map((license) => license.clientName))
      ).sort(),
    [dashboardSoftware]
  );

  const licenseTypes = useMemo(
    () =>
      Array.from(
        new Set(dashboardSoftware.map((license) => license.licenseType))
      ).sort(),
    [dashboardSoftware]
  );

  const statusOptions = useMemo(
    () =>
      Array.from(
        new Set(
          dashboardSoftware.map((license) =>
            getLicenseStatus(license.status, license.expiryDate, today)
          )
        )
      ).sort(),
    [dashboardSoftware, today]
  );

  const filteredLicenses = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return dashboardSoftware
      .filter((license) => {
        const status = getLicenseStatus(
          license.status,
          license.expiryDate,
          today
        );
        const matchesSearch =
          license.softwareName.toLowerCase().includes(search) ||
          license.clientName.toLowerCase().includes(search) ||
          license.licenseType.toLowerCase().includes(search);
        const matchesClient =
          clientFilter === "all" || license.clientName === clientFilter;
        const matchesType =
          licenseTypeFilter === "all" ||
          license.licenseType === licenseTypeFilter;
        const matchesStatus = statusFilter === "all" || status === statusFilter;

        return matchesSearch && matchesClient && matchesType && matchesStatus;
      })
      .sort((left, right) => {
        const leftDays = getDaysUntilExpiry(left.expiryDate, today);
        const rightDays = getDaysUntilExpiry(right.expiryDate, today);
        if (leftDays === null) {
          return rightDays === null ? 0 : 1;
        }
        if (rightDays === null) {
          return -1;
        }
        return leftDays - rightDays;
      });
  }, [
    dashboardSoftware,
    searchTerm,
    clientFilter,
    licenseTypeFilter,
    statusFilter,
    today,
  ]);

  const totalSeats = dashboardSoftware.reduce(
    (total, license) => total + license.quantity,
    0
  );

  const handleResetFilters = () => {
    setSearchTerm("");
    setClientFilter("all");
    setLicenseTypeFilter("all");
    setStatusFilter("all");
  };

  const handleAddLicense = (license: Parameters<typeof addSoftware>[0]) => {
    addSoftware(license);
    setSearchTerm("");
    setClientFilter("all");
    setLicenseTypeFilter("all");
    setStatusFilter("all");
    setIsAddDialogOpen(false);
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
            License Management
          </Typography>
          <Typography color="text.secondary">
            Track license quantities, clients, and upcoming expirations.
          </Typography>
        </Box>
        {can("software:manage") && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsAddDialogOpen(true)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Add License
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
            label="Search Licenses"
            placeholder="Software, client, or license type..."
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
            {clientOptions.map((client) => (
              <MenuItem key={client} value={client}>
                {client}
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
          >
            <MenuItem value="all">All Statuses</MenuItem>
            {statusOptions.map((status) => (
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
            Showing {filteredLicenses.length} of {dashboardSoftware.length}{" "}
            license records ({totalSeats} total seats)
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
                <TableCell><strong>License ID</strong></TableCell>
                <TableCell><strong>Software</strong></TableCell>
                <TableCell><strong>Client</strong></TableCell>
                <TableCell><strong>License Type</strong></TableCell>
                <TableCell><strong>Quantity</strong></TableCell>
                <TableCell><strong>License Key</strong></TableCell>
                <TableCell><strong>Purchase Date</strong></TableCell>
                <TableCell><strong>Expiry Date</strong></TableCell>
                <TableCell><strong>Time Remaining</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredLicenses.length > 0 ? (
                filteredLicenses.map((license) => {
                  const daysUntilExpiry = getDaysUntilExpiry(
                    license.expiryDate,
                    today
                  );
                  const status = getLicenseStatus(
                    license.status,
                    license.expiryDate,
                    today
                  );
                  const remaining =
                    daysUntilExpiry === null
                      ? "No expiry"
                      : daysUntilExpiry < 0
                        ? `${Math.abs(daysUntilExpiry)} days overdue`
                        : `${daysUntilExpiry} days`;

                  return (
                    <TableRow key={license.id} hover>
                      <TableCell>{license.id}</TableCell>
                      <TableCell>
                        <Typography fontWeight={600}>
                          {license.softwareName}
                        </Typography>
                      </TableCell>
                      <TableCell>{license.clientName}</TableCell>
                      <TableCell>{license.licenseType}</TableCell>
                      <TableCell>{license.quantity}</TableCell>
                      <TableCell>
                        {license.licenseKey ? "Configured" : "Not provided"}
                      </TableCell>
                      <TableCell>{formatDate(license.purchaseDate)}</TableCell>
                      <TableCell>{formatDate(license.expiryDate)}</TableCell>
                      <TableCell>{remaining}</TableCell>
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
                  <TableCell colSpan={10} align="center">
                    <Typography color="text.secondary" py={2}>
                      No licenses found. Try adjusting the filters or add a
                      license.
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
          open={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onSave={handleAddLicense}
          nextSoftwareId={nextSoftwareId}
          existingSoftware={dashboardSoftware}
          clients={dashboardClients}
          title="Add New License"
        />
      )}
    </Box>
  );
};

export default Licenses;
