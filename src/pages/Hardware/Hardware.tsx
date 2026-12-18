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
import VisibilityIcon from "@mui/icons-material/Visibility";

import AddAssetDialog from "../../components/assets/AddAssetDialog";
import AssetDetailsDialog from "../../components/assets/AssetDetailsDialog";
import AssetHistoryDialog from "../../components/assets/AssetHistoryDialog";
import EditAssetDialog from "../../components/assets/EditAssetDialog";
import { useAppContext } from "../../context/AppContext";
import type { DashboardAsset } from "../../data/dashboardData";

const hardwareTypes = new Set([
  "laptop",
  "desktop",
  "server",
  "network",
  "printer",
]);

const normalizeStatus = (status: string) =>
  status.toLowerCase().replace(/_/g, " ");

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
  if (!status || status === "not_available") {
    return "default";
  }

  switch (normalizeStatus(status)) {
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

const Hardware = () => {
  const {
    dashboardAssets,
    dashboardClients,
    addAsset,
    updateAsset,
    assetHistory,
    can,
  } = useAppContext();

  const [selectedAsset, setSelectedAsset] = useState<DashboardAsset | null>(
    null
  );
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [hardwareTypeFilter, setHardwareTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const hardwareAssets = useMemo(
    () =>
      dashboardAssets.filter((asset) =>
        hardwareTypes.has(asset.assetType.toLowerCase())
      ),
    [dashboardAssets]
  );

  const nextAssetTag = useMemo(() => {
    const highestAssetTagNumber = dashboardAssets.reduce((max, asset) => {
      const match = asset.assetTag.match(/^AST-(\d+)$/i);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 0);

    return `AST-${String(highestAssetTagNumber + 1).padStart(4, "0")}`;
  }, [dashboardAssets]);

  const clients = useMemo(
    () =>
      Array.from(new Set(hardwareAssets.map((asset) => asset.clientName))).sort(),
    [hardwareAssets]
  );

  const assetTypes = useMemo(
    () =>
      Array.from(new Set(hardwareAssets.map((asset) => asset.assetType))).sort(),
    [hardwareAssets]
  );

  const statuses = useMemo(
    () =>
      Array.from(
        new Set(hardwareAssets.map((asset) => normalizeStatus(asset.status)))
      ).sort(),
    [hardwareAssets]
  );

  const filteredAssets = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return hardwareAssets.filter((asset) => {
      const matchesSearch =
        asset.assetName.toLowerCase().includes(search) ||
        asset.assetTag.toLowerCase().includes(search) ||
        (asset.serialNumber ?? "").toLowerCase().includes(search) ||
        (asset.manufacturer ?? "").toLowerCase().includes(search) ||
        asset.assignedTo.toLowerCase().includes(search);
      const matchesClient =
        clientFilter === "all" || asset.clientName === clientFilter;
      const matchesType =
        hardwareTypeFilter === "all" ||
        asset.assetType === hardwareTypeFilter;
      const matchesStatus =
        statusFilter === "all" ||
        normalizeStatus(asset.status) === statusFilter;

      return matchesSearch && matchesClient && matchesType && matchesStatus;
    });
  }, [
    hardwareAssets,
    searchTerm,
    clientFilter,
    hardwareTypeFilter,
    statusFilter,
  ]);

  const selectedAssetHistory = selectedAsset
    ? assetHistory.filter((entry) => entry.assetRecordId === selectedAsset.id)
    : [];

  const handleResetFilters = () => {
    setSearchTerm("");
    setClientFilter("all");
    setHardwareTypeFilter("all");
    setStatusFilter("all");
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
            Hardware Management
          </Typography>
          <Typography color="text.secondary">
            Manage and monitor hardware across all clients.
          </Typography>
        </Box>
        {can("assets:manage") && (
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setAddDialogOpen(true)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Add Hardware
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
            label="Search Hardware"
            placeholder="Name, tag, serial, assigned to..."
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
            label="Hardware Type"
            size="small"
            fullWidth
            value={hardwareTypeFilter}
            onChange={(event) => setHardwareTypeFilter(event.target.value)}
          >
            <MenuItem value="all">All Hardware Types</MenuItem>
            {assetTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {formatStatus(type)}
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
            {statuses.map((status) => (
              <MenuItem key={status} value={status}>
                {formatStatus(status)}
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
            Showing {filteredAssets.length} of {hardwareAssets.length} hardware
            assets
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
          <Table sx={{ minWidth: 1200 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f6fa" }}>
                <TableCell><strong>Asset Tag</strong></TableCell>
                <TableCell><strong>Hardware</strong></TableCell>
                <TableCell><strong>Type</strong></TableCell>
                <TableCell><strong>Serial Number</strong></TableCell>
                <TableCell><strong>Client</strong></TableCell>
                <TableCell><strong>Assigned To</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Warranty</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <TableRow key={asset.id} hover>
                    <TableCell>{asset.assetTag}</TableCell>
                    <TableCell>
                      <Typography fontWeight={600}>{asset.assetName}</Typography>
                    </TableCell>
                    <TableCell>{formatStatus(asset.assetType)}</TableCell>
                    <TableCell>{asset.serialNumber || "-"}</TableCell>
                    <TableCell>{asset.clientName}</TableCell>
                    <TableCell>{asset.assignedTo || "-"}</TableCell>
                    <TableCell>
                      <Chip
                        label={formatStatus(asset.status)}
                        color={getStatusColor(asset.status)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={formatStatus(asset.warrantyStatus)}
                        color={getStatusColor(asset.warrantyStatus)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => {
                          setSelectedAsset(asset);
                          setDetailsDialogOpen(true);
                        }}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={9} align="center">
                    <Typography color="text.secondary" py={2}>
                      No hardware found. Try adjusting the filters or add a
                      hardware asset.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {can("assets:manage") && (
        <AddAssetDialog
          open={addDialogOpen}
          nextAssetTag={nextAssetTag}
          existingAssets={dashboardAssets}
          clients={dashboardClients}
          onSave={(newAsset) => {
            addAsset(newAsset);
            setAddDialogOpen(false);
          }}
          onClose={() => setAddDialogOpen(false)}
        />
      )}

      <AssetDetailsDialog
        open={detailsDialogOpen}
        asset={selectedAsset}
        canEdit={can("assets:manage")}
        onClose={() => setDetailsDialogOpen(false)}
        onEdit={(asset) => {
          setSelectedAsset(asset);
          setDetailsDialogOpen(false);
          setEditDialogOpen(true);
        }}
        onViewHistory={(asset) => {
          setSelectedAsset(asset);
          setHistoryDialogOpen(true);
        }}
      />

      {can("assets:manage") && (
        <EditAssetDialog
          open={editDialogOpen}
          asset={selectedAsset}
          clients={dashboardClients}
          onSave={(id, updatedAsset) => updateAsset(id, updatedAsset)}
          onClose={() => {
            setEditDialogOpen(false);
            setSelectedAsset(null);
          }}
        />
      )}

      <AssetHistoryDialog
        open={historyDialogOpen}
        assetTag={selectedAsset?.assetTag || ""}
        history={selectedAssetHistory}
        onClose={() => setHistoryDialogOpen(false)}
      />
    </Box>
  );
};

export default Hardware;
