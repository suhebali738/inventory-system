import type { DashboardAsset } from "../../data/dashboardData";
import {
  Box,
  Button,
  Chip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";



const getStatusColor = (status: string) => {
  switch (status) {
    case "assigned":
      return "success";

    case "available":
      return "info";

    case "repair":
      return "warning";

    case "retired":
      return "default";

    case "active":
      return "success";

    default:
      return "default";
  }
};

interface RecentAssetsTableProps {
  assets: DashboardAsset[];
}

const RecentAssetsTable = ({
  assets,
}: RecentAssetsTableProps) => {
  const recentAssets = [...assets]
    .sort(
      (a, b) =>
        new Date(b.purchaseDate).getTime() -
        new Date(a.purchaseDate).getTime()
    )
    .slice(0, 5);
  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          px: 3,
          py: 2,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Recent Assets
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Recently added IT assets
          </Typography>
        </Box>

        <Button
          variant="text"
          size="small"
        >
          View All
        </Button>
      </Box>

      {/* Table */}
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <strong>Asset</strong>
              </TableCell>

              <TableCell>
                <strong>Asset Tag</strong>
              </TableCell>

              <TableCell>
                <strong>Client</strong>
              </TableCell>

              <TableCell>
                <strong>Assigned To</strong>
              </TableCell>

              <TableCell>
                <strong>Status</strong>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {recentAssets.map((asset) => (
              <TableRow
                key={asset.id}
                hover
                sx={{
                  "&:last-child td, &:last-child th": {
                    border: 0,
                  },
                }}
              >
                {/* Asset Name */}
                <TableCell>
                  <Typography sx={{ fontWeight: 500 }}>
                    {asset.assetName}
                  </Typography>
                </TableCell>

                {/* Asset Tag */}
                <TableCell>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                  >
                    {asset.assetTag}
                  </Typography>
                </TableCell>

                {/* Client Name */}
                <TableCell>
                  {asset.clientName}
                </TableCell>

                {/* Assigned To */}
                <TableCell>
                  {asset.assignedTo}
                </TableCell>

                {/* Status */}
                <TableCell>
                  <Chip
                    label={
                      asset.status === "repair"
                        ? "Under Repair"
                      : asset.status.charAt(0).toUpperCase() +
                        asset.status.slice(1)
                  }
                  color={getStatusColor(asset.status)}
                  size="small"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default RecentAssetsTable;