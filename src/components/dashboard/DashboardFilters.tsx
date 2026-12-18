import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
} from "@mui/material";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

export interface DashboardFilterValues {
  client: string;
  assetType: string;
  status: string;
  dateRange: string;
}

interface DashboardFiltersProps {
  filters: DashboardFilterValues;
  onChange: (filters: DashboardFilterValues) => void;
  clients: {
    id: number;
    clientName: string;
  }[];
}

const DashboardFilters = ({
  filters,
  onChange,
  clients,
}: DashboardFiltersProps) => {
  const handleChange = (
    field: keyof DashboardFilterValues,
    value: string
  ) => {
    onChange({
      ...filters,
      [field]: value,
    });
  };

  const handleReset = () => {
    onChange({
      client: "all",
      assetType: "all",
      status: "all",
      dateRange: "all",
    });
  };

  return (
    <Box
      sx={{
        p: 2,
        mb: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        backgroundColor: "background.paper",
      }}
    >
      <Stack
        direction={{
          xs: "column",
          sm: "row",
        }}
        spacing={2}
        sx={{
          alignItems: {
            xs: "stretch",
            sm: "center",
          },
        }}
      >
        {/* Client */}
        <FormControl size="small" fullWidth>
          <InputLabel>Client</InputLabel>

          <Select
            value={filters.client}
            label="Client"
            onChange={(event) =>
              handleChange("client", event.target.value)
            }
          >
            <MenuItem value="all">All Clients</MenuItem>
            {clients.map((client) => (
              <MenuItem key={client.id} value={client.clientName}>
                {client.clientName}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        {/* Asset Type */}
        <FormControl size="small" fullWidth>
          <InputLabel>Asset Type</InputLabel>

          <Select
            value={filters.assetType}
            label="Asset Type"
            onChange={(event) =>
              handleChange("assetType", event.target.value)
            }
          >
            <MenuItem value="all">All Assets</MenuItem>
            <MenuItem value="laptop">Laptop</MenuItem>
            <MenuItem value="desktop">Desktop</MenuItem>
            <MenuItem value="server">Server</MenuItem>
            <MenuItem value="network">Network</MenuItem>
            <MenuItem value="printer">Printer</MenuItem>
          </Select>
        </FormControl>

        {/* Status */}
        <FormControl size="small" fullWidth>
          <InputLabel>Status</InputLabel>

          <Select
            value={filters.status}
            label="Status"
            onChange={(event) =>
              handleChange("status", event.target.value)
            }
          >
            <MenuItem value="all">All Status</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="assigned">Assigned</MenuItem>
            <MenuItem value="repair">In Repair</MenuItem>
            <MenuItem value="available">Available</MenuItem>
            <MenuItem value="retired">Retired</MenuItem>
          </Select>
        </FormControl>

        {/* Date Range */}
        <FormControl size="small" fullWidth>
          <InputLabel>Date Range</InputLabel>

          <Select
            value={filters.dateRange}
            label="Date Range"
            onChange={(event) =>
              handleChange("dateRange", event.target.value)
            }
          >
            <MenuItem value="all">All Time</MenuItem>
            <MenuItem value="7">Last 7 Days</MenuItem>
            <MenuItem value="30">Last 30 Days</MenuItem>
            <MenuItem value="90">Last 90 Days</MenuItem>
            <MenuItem value="365">Last 1 Year</MenuItem>
          </Select>
        </FormControl>

        {/* Reset */}
        <Button
          variant="outlined"
          color="inherit"
          startIcon={<RestartAltIcon />}
          onClick={handleReset}
          sx={{
            minWidth: 120,
            height: 40,
            whiteSpace: "nowrap",
          }}
        >
          Reset
        </Button>
      </Stack>
    </Box>
  );
};

export default DashboardFilters;