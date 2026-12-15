
import { useState } from "react";
import type { DashboardAsset } from "../../data/dashboardData";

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

import AddIcon from "@mui/icons-material/Add";
import VisibilityIcon from "@mui/icons-material/Visibility";

import AddAssetDialog from "../../components/assets/AddAssetDialog";
import AssetDetailsDialog from "../../components/assets/AssetDetailsDialog";
import EditAssetDialog from "../../components/assets/EditAssetDialog";
import AssetHistoryDialog from "../../components/assets/AssetHistoryDialog";

const getStatusColor = (status?: string) => {
  if (!status || status === "not_available") {
    return "default";
  }

  const normalizedStatus = status.toLowerCase().replace(/_/g, " ");

  switch (normalizedStatus) {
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

const formatStatus = (status?: string) => {
  if (!status || status === "not_available") {
    return "Not Available";
  }

  return status.replace(/_/g, " ").replace(/\b\w/g, (char) =>
    char.toUpperCase()
  );
};

const Assets = () => {
  const {
    dashboardAssets,
    dashboardClients,
    addAsset,
    updateAsset,
    assetHistory,
  } = useAppContext();

  const [selectedAsset, setSelectedAsset] = useState<DashboardAsset | null>(null);

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [historyDialogOpen, setHistoryDialogOpen] = useState(false);

  // Generate next Asset Tag
  const highestAssetTagNumber = dashboardAssets.reduce((max, asset) => {
    const match = asset.assetTag.match(/^AST-(\d+)$/i);

    if (!match) return max;

    return Math.max(max, Number(match[1]));
  }, 0);

  const nextAssetTag = `AST-${String(highestAssetTagNumber + 1).padStart(4, "0")}`;

  // Filter States
  const [searchTerm, setSearchTerm] = useState("");
  const [clientFilter, setClientFilter] = useState("all");
  const [assetTypeFilter, setAssetTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Filter Assets
  const filteredAssets = dashboardAssets.filter((asset) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      asset.assetName.toLowerCase().includes(search) ||
      asset.assetTag.toLowerCase().includes(search) ||
      (asset.serialNumber || "").toLowerCase().includes(search);

    const matchesClient =
      clientFilter === "all" ||
      asset.clientName === clientFilter;

    const matchesAssetType =
      assetTypeFilter === "all" ||
      asset.assetType === assetTypeFilter;

    const matchesStatus =
      statusFilter === "all" ||
      asset.status.toLowerCase().replace(/_/g, " ") === statusFilter;

    return (
      matchesSearch &&
      matchesClient &&
      matchesAssetType &&
      matchesStatus
    );
  });

  // Unique Filter Options
  const uniqueClients = Array.from(
    new Set(dashboardAssets.map((asset) => asset.clientName))
  );

  const uniqueAssetTypes = Array.from(
    new Set(dashboardAssets.map((asset) => asset.assetType))
  );

  // Reset Filters
  const resetFilters = () => {
    setSearchTerm("");
    setClientFilter("all");
    setAssetTypeFilter("all");
    setStatusFilter("all");
  };

  // Get History for Selected Asset
  const selectedAssetHistory = selectedAsset
    ? assetHistory.filter(
        (entry) => entry.assetRecordId === selectedAsset.id
      )
    : [];

  return (
    <Box>
      {/* Page Header */}
      <Box
        mb={3}
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        flexWrap="wrap"
        gap={2}
      >
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Asset Management
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Manage and monitor all IT assets across all clients.
          </Typography>
        </Box>

        {/* Add New Asset Button */}
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setAddDialogOpen(true)}
        >
          Add New Asset
        </Button>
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
            label="Search Assets"
            placeholder="Asset name, tag, serial number..."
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
            label="Asset Type"
            size="small"
            value={assetTypeFilter}
            onChange={(e) => setAssetTypeFilter(e.target.value)}
          >
            <MenuItem value="all">All Asset Types</MenuItem>

            {uniqueAssetTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type.charAt(0).toUpperCase() + type.slice(1).toLowerCase()}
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
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="assigned">Assigned</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </Box>

        {/* Filter Footer */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Showing {filteredAssets.length} of {dashboardAssets.length} assets
          </Typography>

          <Typography
            component="span"
            onClick={resetFilters}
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

      {/* Assets Table */}
      <Paper elevation={1} sx={{ borderRadius: 2 }}>
        <TableContainer>
          <Table sx={{ minWidth: 1100 }}>
            <TableHead>
              <TableRow>
                <TableCell><strong>Asset Tag</strong></TableCell>
                <TableCell><strong>Asset Name</strong></TableCell>
                <TableCell><strong>Serial Number</strong></TableCell>
                <TableCell><strong>Client</strong></TableCell>
                <TableCell><strong>Asset Type</strong></TableCell>
                <TableCell><strong>Assigned To</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Warranty</strong></TableCell>
                <TableCell><strong>ADP</strong></TableCell>
                <TableCell align="center"><strong>Actions</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredAssets.length > 0 ? (
                filteredAssets.map((asset) => (
                  <TableRow key={asset.id} hover>
                    <TableCell>{asset.assetTag}</TableCell>
                    <TableCell>{asset.assetName}</TableCell>
                    <TableCell>{asset.serialNumber || "-"}</TableCell>
                    <TableCell>{asset.clientName}</TableCell>

                    <TableCell>
                      {asset.assetType.charAt(0).toUpperCase() +
                        asset.assetType.slice(1).toLowerCase()}
                    </TableCell>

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

                    <TableCell>
                      <Chip
                        label={formatStatus(asset.adpStatus)}
                        color={getStatusColor(asset.adpStatus)}
                        size="small"
                      />
                    </TableCell>

                    {/* Only View Button in Actions */}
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
                  <TableCell colSpan={10} align="center">
                    No assets available.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Add Asset Dialog */}
      <AddAssetDialog
        open={addDialogOpen}
        nextAssetTag={nextAssetTag}
        existingAssets={dashboardAssets}
        clients={dashboardClients}
        onSave={(newAsset) => {
          addAsset(newAsset);
          setAddDialogOpen(false);
        }}
        onClose={() => {
          setAddDialogOpen(false);
        }}
      />

      {/* Asset Details Dialog */}
      <AssetDetailsDialog
        open={detailsDialogOpen}
        asset={selectedAsset}
        onClose={() => {
          setDetailsDialogOpen(false);
        }}
        onEdit={(asset) => {
          setSelectedAsset(asset);
          setDetailsDialogOpen(false);
          setEditDialogOpen(true);
        }}
        onViewHistory={(asset) => {
          setSelectedAsset(asset);
          setDetailsDialogOpen(false);
          setHistoryDialogOpen(true);
        }}
      />

      {/* Edit Asset Dialog */}
      <EditAssetDialog
        open={editDialogOpen}
        asset={selectedAsset}
        clients={dashboardClients}
        onSave={(id, updatedAsset) => {
          updateAsset(id, updatedAsset);
        }}
        onClose={() => {
          setEditDialogOpen(false);
          setSelectedAsset(null);
        }}
      />

      {/* Asset History Dialog */}
      <AssetHistoryDialog
        open={historyDialogOpen}
        assetTag={selectedAsset?.assetTag || ""}
        history={selectedAssetHistory}
        onClose={() => {
          setHistoryDialogOpen(false);
        }}
      />
    </Box>
  );
};

export default Assets;
